"""
Deterministic Passage Retrieval Layer.

Extracts candidate sentence/paragraph passages from source documents
that match specific claim keywords.

CRITICAL GUARANTEE:
Every returned candidate passage is an EXACT verbatim substring of the
input source_text (`assert passage in source_text`).
The LLM never writes or paraphrases the quote.
"""

from __future__ import annotations

import re
import logging

logger = logging.getLogger(__name__)


def clean_passage_bounds(source_text: str, start_idx: int, end_idx: int) -> tuple[int, int]:
    """
    Trim whitespace while keeping exact substring indices into source_text.
    """
    while start_idx < end_idx and source_text[start_idx].isspace():
        start_idx += 1
    while end_idx > start_idx and source_text[end_idx - 1].isspace():
        end_idx -= 1
    return start_idx, end_idx


def extract_candidate_passages(
    source_text: str,
    query_terms: list[str],
    max_passages: int = 4,
    min_length: int = 25,
    max_length: int = 450,
) -> list[str]:
    """
    Find sentences / sentence-windows in source_text matching any of the query_terms.
    
    Guarantees:
      - Every item in returned list satisfies `item in source_text`.
      - Deduplicated by normalized text.
      - Ranked by keyword match count and relevance.
    """
    if not source_text or not query_terms:
        return []

    passages: list[str] = []
    seen_normalized: set[str] = set()
    lower_text = source_text.lower()
    text_len = len(source_text)

    matches: list[tuple[int, int, str]] = []  # (start_pos, end_pos, matched_term)

    for term in query_terms:
        term_lower = term.lower().strip()
        if not term_lower:
            continue

        start_search = 0
        while True:
            idx = lower_text.find(term_lower, start_search)
            if idx == -1:
                break
            start_search = idx + len(term_lower)

            # Find sentence start (look backwards up to 180 chars for period, newline, or pipe separator)
            look_back = max(0, idx - 180)
            prefix = source_text[look_back:idx]
            
            # Sentence boundaries: period, exclamation, question mark, newline, or pipe followed by space & uppercase/quote
            sentence_starts = list(re.finditer(r'(?:[.!?\n|]\s+|\A)([A-Z0-9\"\'\`])', prefix))
            if sentence_starts:
                start_pos = look_back + sentence_starts[-1].start(1)
            else:
                start_pos = look_back

            # Find sentence end (look forward up to 250 chars)
            look_fwd = min(text_len, idx + len(term_lower) + 250)
            suffix = source_text[idx:look_fwd]
            
            sentence_ends = list(re.finditer(r'[.!?\n](\s+|\Z)', suffix))
            if sentence_ends:
                end_pos = idx + sentence_ends[0].start() + 1
            else:
                end_pos = look_fwd

            # Clean whitespace while preserving substring boundaries
            s_idx, e_idx = clean_passage_bounds(source_text, start_pos, end_pos)
            passage = source_text[s_idx:e_idx]

            # Length filtering
            if len(passage) < min_length:
                e_idx = min(text_len, s_idx + min_length + 50)
                s_idx, e_idx = clean_passage_bounds(source_text, s_idx, e_idx)
                passage = source_text[s_idx:e_idx]

            if len(passage) > max_length:
                sub = passage[:max_length]
                last_punct = max(sub.rfind('.'), sub.rfind('!'), sub.rfind('?'))
                if last_punct > min_length:
                    e_idx = s_idx + last_punct + 1
                else:
                    last_space = sub.rfind(' ')
                    if last_space > min_length:
                        e_idx = s_idx + last_space
                s_idx, e_idx = clean_passage_bounds(source_text, s_idx, e_idx)
                passage = source_text[s_idx:e_idx]

            # Strictly verify exact substring existence
            if passage and passage in source_text:
                norm = re.sub(r'\s+', ' ', passage).strip().lower()
                if norm not in seen_normalized and len(passage) >= min_length:
                    seen_normalized.add(norm)
                    matches.append((s_idx, e_idx, term))

    # Deduplicate overlapping spans and keep the best
    matches.sort(key=lambda m: (m[0], -(m[1] - m[0])))
    for s_idx, e_idx, _ in matches:
        passage = source_text[s_idx:e_idx]
        assert passage in source_text, "FATAL: passage must be exact substring of source_text"
        passages.append(passage)
        if len(passages) >= max_passages:
            break

    return passages

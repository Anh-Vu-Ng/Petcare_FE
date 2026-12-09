import React, { memo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion, useReducedMotion } from 'framer-motion';
import {
  User,
  Compass,
  Clock,
  FileText,
  ChevronDown,
  ChevronRight,
  Search,
  Wrench,
  FileCode,
  Sparkles,
  Database,
  PawPrint,
} from 'lucide-react';
import { Message } from '../../types/chat';
import { formatTime } from '../../utils/formatters';
import { cn } from '../../utils/cn';

interface MessageBubbleProps {
  message: Message;
}

const TIMING_LABELS: Record<string, string> = {
  rewrite_query: 'Viết lại truy vấn',
  intent_router: 'Phân loại ý định',
  cache_lookup: 'Kiểm tra bộ nhớ đệm',
  hybrid_retrieval: 'Truy xuất tài liệu',
  jina_reranker: 'Xếp hạng độ phù hợp',
  tool_lookup: 'Tra cứu dữ liệu hệ thống',
  qa_generation: 'Tổng hợp câu trả lời',
  cache_store: 'Lưu bộ nhớ đệm',
};

export const MessageBubble = memo(function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const reduce = useReducedMotion();
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isTimingOpen, setIsTimingOpen] = useState(false);

  const hasMetadata = Boolean(
    message.intent ||
      message.elapsed_time !== undefined ||
      message.standalone_query ||
      (Array.isArray(message.context_docs) && message.context_docs.length > 0) ||
      (message.timing &&
        typeof message.timing === 'object' &&
        !Array.isArray(message.timing) &&
        Object.keys(message.timing).length > 0)
  );

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={cn('flex w-full mb-5 first:mt-1', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'flex w-full max-w-[94%] sm:max-w-[88%]',
          isUser ? 'justify-end pl-6' : 'justify-start pr-2 sm:pr-4'
        )}
      >
        {/* Clay Avatar */}
        <div
          className={cn(
            'flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center mt-0.5 border-2 text-xs font-bold shadow-[var(--shadow-clay-soft)]',
            isUser
              ? 'bg-surface-subtle border-clay text-brand-teal-ink order-2 ml-2.5'
              : 'bg-accent-collar border-white/30 text-white order-1 mr-2.5'
          )}
          aria-hidden="true"
        >
          {isUser ? <User size={16} /> : <PawPrint size={16} />}
        </div>

        {/* Message Bubble & Timestamp */}
        <div className={cn('flex flex-col min-w-0', isUser ? 'items-end order-1' : 'items-start order-2 w-full')}>
          <div
            className={cn(
              'px-4 py-3.5 rounded-[22px] text-sm sm:text-base leading-relaxed',
              isUser
                ? 'bg-brand-teal border-2 border-white/20 text-brand-teal-on rounded-tr-[6px] shadow-[var(--shadow-clay-blue)]'
                : 'bg-surface-pure border-2 border-rim text-ink-primary rounded-tl-[6px] clay-tile w-full'
            )}
          >
            {isUser ? (
              <div className="whitespace-pre-wrap">{message.content}</div>
            ) : message.content === '' ? (
              <div className="space-y-2.5 py-1 w-[180px] sm:w-[320px]">
                <div className="h-2.5 rounded-full w-full shimmer-loading" />
                <div className="h-2.5 rounded-full w-[85%] shimmer-loading" />
                <div className="h-2.5 rounded-full w-[60%] shimmer-loading" />
              </div>
            ) : (
              <>
                <div className="prose prose-sm sm:prose-base max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      table: ({ children, ...props }) => (
                        <div className="overflow-x-auto max-w-full my-3 rounded-[14px] border-2 border-rim">
                          <table {...props}>{children}</table>
                        </div>
                      ),
                    }}
                  >
                    {String(message.content || '')}
                  </ReactMarkdown>
                </div>

                {/* Subtle RAG Inspector Toggle */}
                {hasMetadata && (
                  <div className="mt-3 pt-2.5 border-t border-divider">
                    <button
                      type="button"
                      onClick={() => setIsInspectorOpen((prev) => !prev)}
                      aria-expanded={isInspectorOpen}
                      className="flex items-center justify-between w-full text-left text-xs text-ink-secondary hover:text-ink-slate py-1.5 px-2.5 rounded-full hover:bg-surface-subtle/80 transition-colors cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                    >
                      <span className="flex items-center gap-1.5 font-medium flex-wrap">
                        <Database size={14} className="text-ink-slate" aria-hidden="true" />
                        <span>Chi tiết nguồn RAG</span>
                        {message.num_docs !== undefined && message.num_docs > 0 && (
                          <span className="font-mono tabular-nums text-xs text-ink-muted">
                            · {message.num_docs} tài liệu
                          </span>
                        )}
                        {message.elapsed_time !== undefined && (
                          <span className="font-mono tabular-nums text-xs text-ink-muted">
                            · {(Number(message.elapsed_time) || 0).toFixed(2)}s
                          </span>
                        )}
                      </span>
                      {isInspectorOpen ? (
                        <ChevronDown size={15} className="text-ink-muted flex-shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronRight size={15} className="text-ink-muted flex-shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    <div className="collapse-grid" data-open={isInspectorOpen}>
                      <div className="collapse-inner">
                        <div className="mt-2.5 space-y-2.5">
                          {/* Intent & Metrics Chips */}
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {message.intent && (
                              <span
                                className={cn(
                                  'px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wide border',
                                  message.intent === 'KNOWLEDGE' &&
                                    'bg-state-warning-soft text-state-warning-ink border-state-warning-border',
                                  message.intent === 'TOOL' &&
                                    'bg-slate-soft text-slate-soft-ink border-slate-soft-border',
                                  message.intent === 'GREETING' &&
                                    'bg-state-success-soft text-state-success-ink border-state-success-border'
                                )}
                              >
                                {message.intent === 'KNOWLEDGE' && <Compass size={12} aria-hidden="true" />}
                                {message.intent === 'TOOL' && <Wrench size={12} aria-hidden="true" />}
                                {message.intent === 'GREETING' && <Sparkles size={12} aria-hidden="true" />}
                                {message.intent}
                              </span>
                            )}

                            {message.elapsed_time !== undefined && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-ink-secondary bg-surface-subtle border border-rim px-2.5 py-1 rounded-full font-mono tabular-nums">
                                <Clock size={12} className="text-ink-muted" aria-hidden="true" />
                                {(Number(message.elapsed_time) || 0).toFixed(2)}s
                              </span>
                            )}

                            {message.num_docs !== undefined && message.num_docs > 0 && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-ink-secondary bg-surface-subtle border border-rim px-2.5 py-1 rounded-full font-mono tabular-nums">
                                <FileText size={12} className="text-ink-muted" aria-hidden="true" />
                                {message.num_docs} tài liệu
                              </span>
                            )}
                          </div>

                          {/* Standalone Query */}
                          {message.standalone_query && message.standalone_query !== message.content && (
                            <div className="flex items-start gap-2 text-xs text-ink-secondary clay-inset rounded-[14px] p-3 leading-relaxed">
                              <Search size={14} className="text-ink-slate mt-0.5 flex-shrink-0" aria-hidden="true" />
                              <div>
                                <span className="font-semibold text-ink-primary">Truy vấn chuẩn hóa:</span>{' '}
                                <span className="italic">&ldquo;{message.standalone_query}&rdquo;</span>
                              </div>
                            </div>
                          )}

                          {/* Retrieved Context Documents */}
                          {Array.isArray(message.context_docs) && message.context_docs.length > 0 && (
                            <div>
                              <button
                                type="button"
                                onClick={() => setIsDocsOpen(!isDocsOpen)}
                                aria-expanded={isDocsOpen}
                                className="flex items-center justify-between w-full px-3.5 py-2.5 text-xs font-semibold text-ink-primary bg-surface-subtle hover:bg-surface-hover border border-rim rounded-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                              >
                                <span className="flex items-center gap-1.5">
                                  <Search size={13} className="text-ink-slate" aria-hidden="true" />
                                  <span>Dữ liệu đã truy xuất ({message.context_docs.length})</span>
                                </span>
                                {isDocsOpen ? (
                                  <ChevronDown size={15} className="text-ink-muted" aria-hidden="true" />
                                ) : (
                                  <ChevronRight size={15} className="text-ink-muted" aria-hidden="true" />
                                )}
                              </button>

                              {isDocsOpen && (
                                <div className="mt-2 space-y-2 max-h-[240px] overflow-y-auto pr-1 no-scrollbar">
                                  {message.context_docs.map((doc, idx) => {
                                    const scores: string[] = [];
                                    const rerankNum = Number(doc?.rerank_score);
                                    if (!isNaN(rerankNum) && doc?.rerank_score !== undefined) {
                                      scores.push(`Rerank ${rerankNum.toFixed(4)}`);
                                    }
                                    const rrfNum = Number(doc?.rrf_score);
                                    if (!isNaN(rrfNum) && doc?.rrf_score !== undefined) {
                                      scores.push(`RRF ${rrfNum.toFixed(4)}`);
                                    }
                                    const scoreText = scores.join(' · ');

                                    return (
                                      <div
                                        key={idx}
                                        className="bg-surface-subtle/60 border border-rim rounded-[14px] p-3 text-xs text-ink-secondary"
                                      >
                                        <div className="flex items-center gap-1.5 font-semibold text-ink-primary mb-1.5 pb-1.5 border-b border-divider flex-wrap">
                                          <FileCode size={13} className="text-ink-muted" aria-hidden="true" />
                                          <span>Tài liệu {idx + 1}</span>
                                          {doc?.source && (
                                            <span
                                              className="text-xs bg-surface-pure text-ink-secondary px-2 py-0.5 rounded-full font-mono truncate max-w-[200px] border border-rim"
                                              title={doc.source}
                                            >
                                              {doc.source}
                                            </span>
                                          )}
                                          {scoreText && (
                                            <span className="text-xs font-mono tabular-nums text-ink-slate font-semibold ml-auto">
                                              {scoreText}
                                            </span>
                                          )}
                                        </div>
                                        <div className="whitespace-pre-wrap font-mono text-xs bg-surface-pure border border-divider rounded-[10px] p-2.5 max-h-[120px] overflow-y-auto no-scrollbar text-ink-primary">
                                          {doc?.content}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Timing Breakdown */}
                          {message.timing &&
                            typeof message.timing === 'object' &&
                            !Array.isArray(message.timing) &&
                            Object.keys(message.timing).length > 0 && (
                              <div>
                                <button
                                  type="button"
                                  onClick={() => setIsTimingOpen(!isTimingOpen)}
                                  aria-expanded={isTimingOpen}
                                  className="flex items-center justify-between w-full px-3.5 py-2.5 text-xs font-semibold text-ink-primary bg-surface-subtle hover:bg-surface-hover border border-rim rounded-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                                >
                                  <span className="flex items-center gap-1.5">
                                    <Clock size={13} className="text-accent-collar-ink" aria-hidden="true" />
                                    <span>Thời gian xử lý</span>
                                  </span>
                                  {isTimingOpen ? (
                                    <ChevronDown size={15} className="text-ink-muted" aria-hidden="true" />
                                  ) : (
                                    <ChevronRight size={15} className="text-ink-muted" aria-hidden="true" />
                                  )}
                                </button>

                                {isTimingOpen && (
                                  <div className="mt-2 bg-surface-subtle/60 border border-rim rounded-[14px] p-3 space-y-2.5">
                                    {(() => {
                                      const timingValues = Object.values(message.timing).map(
                                        (v) => Number(v) || 0
                                      );
                                      const totalElapsed =
                                        Number(message.elapsed_time) ||
                                        timingValues.reduce((a, b) => a + b, 0) ||
                                        1;

                                      return Object.entries(message.timing).map(([key, rawVal]) => {
                                        const val = Number(rawVal) || 0;
                                        const label = TIMING_LABELS[key] || key;
                                        const ratio = Math.min(Math.max(val / totalElapsed, 0), 1);

                                        return (
                                          <div key={key} className="space-y-1 text-xs">
                                            <div className="flex justify-between font-medium text-ink-secondary">
                                              <span>{label}</span>
                                              <span className="font-mono tabular-nums text-xs text-ink-primary font-semibold">
                                                {val.toFixed(3)}s ({(ratio * 100).toFixed(1)}%)
                                              </span>
                                            </div>
                                            <div className="w-full h-1.5 bg-rim rounded-full overflow-hidden">
                                              <div
                                                style={{ transform: `scaleX(${ratio})` }}
                                                className="h-full w-full origin-left bg-brand-teal rounded-full transition-transform duration-300 motion-reduce:transition-none"
                                              />
                                            </div>
                                          </div>
                                        );
                                      });
                                    })()}
                                  </div>
                                )}
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <span className="text-xs font-mono tabular-nums text-ink-muted mt-1.5 px-1.5">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </motion.div>
  );
});

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { decryptProtectedPost, ProtectedContentError } from "../protectedContent.ts";
import type { Post } from "../types.ts";
import "./ProtectedArticleGate.css";

export function ProtectedArticleGate({ post, onUnlock }: { post: Post; onUnlock: (markdown: string) => void }) {
  const [password, setPassword] = useState("");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (working) return;
    if (!password) {
      setError("请输入密码。");
      inputRef.current?.focus();
      return;
    }
    setWorking(true);
    setError("");
    try {
      const markdown = await decryptProtectedPost(post.slug, password);
      onUnlock(markdown);
    } catch (cause) {
      setError(cause instanceof ProtectedContentError ? cause.message : "解密失败，请稍后重试。");
      setWorking(false);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  };

  return (
    <section className="locked-article" aria-labelledby="locked-article-title">
      <div className="locked-article-card">
        <span className="locked-article-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
            <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
          </svg>
          PRIVATE · 加密文章
        </span>
        <h2 id="locked-article-title">这篇文章需要密码才能查看</h2>
        <p className="locked-article-copy">正文已使用 AES-256-GCM 加密保存，输入密码后会在你的浏览器本地解密。</p>
        {post.passwordHint && <p className="locked-article-hint">密码提示：{post.passwordHint}</p>}
        <form className="locked-article-form" onSubmit={submit}>
          <label htmlFor="locked-article-password">文章密码</label>
          <div className="locked-article-row">
            <input
              id="locked-article-password"
              ref={inputRef}
              type="password"
              autoComplete="off"
              spellCheck={false}
              placeholder="输入密码"
              value={password}
              disabled={working}
              autoFocus
              onChange={(event) => {
                setPassword(event.target.value);
                if (error) setError("");
              }}
            />
            <button type="submit" disabled={working || !password}>{working ? "解锁中…" : "解锁文章"}</button>
          </div>
        </form>
        {error && <p className="locked-article-error" role="alert">{error}</p>}
        <p className="locked-article-note">密码不会上传或保存；刷新页面后需要再次输入。</p>
      </div>
    </section>
  );
}

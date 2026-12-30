"use client";

import styles from "./ContactForm.module.css";

export default function ContactForm() {
  // 表單未串接後端，攔下原生送出以免填寫內容出現在網址
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          aria-label="姓名"
          autoComplete="name"
          placeholder="輸入您的姓名"
          required
        />
      </div>
      <div>
        <input
          type="email"
          name="email"
          aria-label="Email"
          autoComplete="email"
          placeholder="輸入您的 Email"
          required
        />
      </div>
      <div>
        <textarea
          name="message"
          aria-label="訊息"
          placeholder="您想傳給我的訊息"
          rows={8}></textarea>
      </div>
      <div>
        <button type="submit">填好送出</button>
      </div>
    </form>
  );
}

import styles from "./ContactInfo.module.css";

import ContactForm from "./ContactForm";
import HeadingWithLine from "../ui/HeadingWithLine";

export default function ContactInfo() {
  // 聯絡頁的資訊與表單，提供多管道聯繫方式
  return (
    <section className={styles.container}>
      <HeadingWithLine headingContent="歡迎來信聯絡" isH1 />
      <div className={styles.info_and_form_wrapper}>
        <div className={styles.info}>
          <h2>讓我們建立聯繫</h2>
          <a
            href="mailto:service@hexschool.com?subject=您好，我想與您合作。&body=如果您看到這封 Email，請回覆我，期待與您合作，謝謝！">
            Email：service@hexschool.com
          </a>
          <a href="tel:0911111111">
            電話：0911111111
          </a>
          <p>
            歡迎隨時透過表單、Email 或電話來聯絡我！
            <br />
            期待能夠與您一同完成一份獨一無二且精緻的作品
          </p>
        </div>
        <div className={styles.form_wrapper}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

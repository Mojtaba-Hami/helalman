"use client"
import React, { useState, useEffect, useRef } from 'react';

// کامپوننت آیکون برای حالت لودینگ (نشانگر تایپ کردن)
const TypingIndicator = () => (
  <div className="flex items-center space-x-1.5 p-2">
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
  </div>
);

// کامپوننت اصلی چت
export default function App() {
  // State برای نگهداری لیست پیام‌ها
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'سلام! من هوش مصنوعی جمعیت هلال احمر هستم. چطور می‌تونم در زمینه فعالیت‌های داوطلبانه کمکتون کنم؟',
      sender: 'ai',
    },
  ]);
  // State برای نگهداری مقدار ورودی کاربر
  const [inputValue, setInputValue] = useState('');
  // State برای نمایش وضعیت لودینگ هنگام دریافت پاسخ از سرور
  const [isLoading, setIsLoading] = useState(false);

  // Ref برای اسکرول خودکار به آخرین پیام
  const messagesEndRef = useRef(null);

  // تابع برای اسکرول به پایین
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // با هر بار تغییر در پیام‌ها، به صورت خودکار به آخرین پیام اسکرول می‌شود
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);
  
  // استایل‌ها در یک آبجکت برای خوانایی بهتر
  const styles = {
    chatContainer: "flex flex-col h-[calc(100vh-6.5rem)] bg-gray-100 dark:bg-gray-900 font-['Yekan_Bakh'] overflow-hidden", // توجه: فونت باید در پروژه شما نصب شده باشد
    header: "bg-white dark:bg-gray-800 shadow-md p-4 flex items-center flex-shrink-0",
    headerTitle: "text-xl font-bold text-gray-800 dark:text-white ml-3",
    helalAhmarLogo: "w-10 h-10", // لوگوی هلال احمر
    messagesContainer: "flex-1 p-4 overflow-y-auto",
    messageBubble: "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl mb-2 shadow",
    userMessage: "bg-red-600 text-white self-end rounded-br-lg ml-auto",
    aiMessage: "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 self-start rounded-bl-lg mr-auto",
    inputForm: "bg-white dark:bg-gray-800 p-4 flex items-center shadow-t-md flex-shrink-0",
    textInput: "flex-1 p-3 border-2 border-gray-200 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white transition-all duration-300",
    sendButton: "mr-4 p-3 bg-red-600 text-white rounded-full hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300",
  };

  // تابع برای ارسال پیام
  const handleSendMessage = async (e) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput) return;

    // افزودن پیام کاربر به لیست پیام‌ها
    const userMessage = {
      id: Date.now(),
      text: trimmedInput,
      sender: 'user',
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // ارسال درخواست به API
      const response = await fetch('https://n8n.raro.ir/webhook/ask-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // تغییر کانتنت تایپ به جیسون
        },
        // ارسال متن کاربر در قالب جیسون با کلید question
        body: JSON.stringify({ question: trimmedInput }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      // پاسخ را به صورت JSON دریافت می‌کنیم
      const aiResponseJson = await response.json();
      // مقدار answer را از پاسخ JSON استخراج می‌کنیم
      const aiResponseText = aiResponseJson.answer;


      // افزودن پاسخ AI به لیست پیام‌ها
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponseText || "پاسخی دریافت نشد.",
        sender: 'ai',
      };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);

    } catch (error) {
      console.error('Error fetching AI response:', error);
      // نمایش پیام خطا در چت
      const errorMessage = {
        id: Date.now() + 1,
        text: 'متاسفانه در ارتباط با سرور مشکلی پیش آمد. لطفا دوباره تلاش کنید.',
        sender: 'ai',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.chatContainer} dir="rtl">
       
      {/* هدر صفحه
      <header className={styles.header}>
        <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Red_Crescent.svg/1200px-Red_Crescent.svg.png" 
            alt="لوگوی هلال احمر" 
            className={styles.helalAhmarLogo}
        />
        <h1 className={styles.headerTitle}>پشتیبانی هوشمند هلال احمر</h1>
      </header> */}

      {/* بخش نمایش پیام‌ها */}
      <div className={styles.messagesContainer}>
        <div className="flex flex-col space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`${styles.messageBubble} ${
                  msg.sender === 'user' ? styles.userMessage : styles.aiMessage
                }`}
              >
                {/* اگر فرستنده هوش مصنوعی بود، متن را به عنوان HTML رندر کن */}
                {msg.sender === 'ai' ? (
                  <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                ) : (
                  // در غیر این صورت، متن عادی را نمایش بده
                  msg.text
                )}
              </div>
            </div>
          ))}
          
          {/* نمایش نشانگر تایپ کردن AI */}
          {isLoading && (
            <div className="flex justify-start">
              <div className={`${styles.messageBubble} ${styles.aiMessage}`}>
                <TypingIndicator />
              </div>
            </div>
          )}

          {/* این المنت خالی برای اسکرول به پایین استفاده می‌شود */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* فرم ورودی پیام */}
      <form onSubmit={handleSendMessage} className={styles.inputForm}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="پیام خود را بنویسید..."
          className={styles.textInput}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className={styles.sendButton}
        >
            {/* آیکون ارسال به صورت SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" viewFill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" ><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </form>
    </div>
  );
}


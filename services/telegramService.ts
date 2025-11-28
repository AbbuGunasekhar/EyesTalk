export const sendToTelegram = async (botToken: string, chatId: string, message: string): Promise<boolean> => {
  if (!botToken || !chatId) {
    console.warn("Telegram credentials missing");
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error("Telegram Send Error:", error);
    return false;
  }
};

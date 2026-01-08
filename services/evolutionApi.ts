
import { Message, EvolutionConfig } from '../types';

export const sendMessage = async (config: EvolutionConfig, number: string, text: string) => {
  const cleanNumber = number.replace(/\D/g, '');
  try {
    const response = await fetch(`${config.baseUrl}/message/sendText/${config.instanceName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': config.apiKey
      },
      body: JSON.stringify({
        number: cleanNumber,
        options: {
          delay: 1200,
          presence: "composing",
          linkPreview: false
        },
        textMessage: {
          text: text
        }
      })
    });
    return await response.json();
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const fetchMessages = async (config: EvolutionConfig, number: string): Promise<Message[]> => {
  const cleanNumber = number.replace(/\D/g, '');
  try {
    const response = await fetch(`${config.baseUrl}/chat/findMessages/${config.instanceName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': config.apiKey
      },
      body: JSON.stringify({
        where: {
          key: {
            remoteJid: `${cleanNumber}@s.whatsapp.net`
          }
        }
      })
    });
    const data = await response.json();
    
    // Mapping Evolution API response to our UI format
    return (data.messages || []).map((m: any) => ({
      id: m.key.id,
      fromMe: m.key.fromMe,
      content: m.message?.conversation || m.message?.extendedTextMessage?.text || "[Arquivo/Imagem]",
      timestamp: m.messageTimestamp * 1000
    })).reverse();
  } catch (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
};

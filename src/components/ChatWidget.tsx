'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { MessageCircle, X, Send, Phone, Mail, Clock, User, Bot, MessageSquare, Image as ImageIcon, Paperclip } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { RecommendedProduct } from '@/types/products';
import {get} from "lodash";
import {useSystem} from "@/context/system-context";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  image?: string;
  responseId?: string;
  recommended_products?: RecommendedProduct[];
  first_products?: RecommendedProduct[];
}

const ChatWidget = () => {
  const { system } = useSystem();
  const selectedShop = get(system, 'selectedShop')
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chat-messages');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }));
        } catch (e) {
          console.error('Error parsing saved messages:', e);
        }
      }
    }
    return [
      {
        id: '1',
        text: 'Здравствуйте! У вас возникли вопросы? Мы с удовольствием ответим!',
        isUser: false,
        timestamp: new Date()
      }
    ];
  });
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    scrollToBottom();
  }, [isOpen]);

  // Prevent body scroll when chat is open
  useEffect(() => {
    if (isOpen) {
      // Save current overflow style
      const originalStyle = window.getComputedStyle(document.body).overflow;
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Cleanup function to restore original overflow
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);

  // Save messages to localStorage (keep only last 10)
  useEffect(() => {
    if (typeof window !== 'undefined' && messages.length > 0) {
      const messagesToSave = messages.slice(-10); // Keep only last 20 messages
      localStorage.setItem('chat-messages', JSON.stringify(messagesToSave));
    }
  }, [messages]);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() && !selectedImage) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
      timestamp: new Date(),
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, newMessage]);
    const userMessage = message;
    setMessage('');
    setSelectedImage(null);
    setIsTyping(true);

    try {
      // OpenAI API ga so'rov yuborish
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          previous_response_id: messages[messages.length - 1].responseId || null,
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: data.reply || 'Извините, произошла ошибка при обработке вашего сообщения.',
          isUser: false,
          timestamp: new Date(),
          responseId: data.id,
          recommended_products: data.recommended_products.reduce((prev,curr) => [...prev, {
            id: curr.id,
            slug: curr.slug,
            translate: {
              name: get(curr.translate, 'name')
            },
            name: curr.name,
            quantity: curr.quantity
          }], []),
          first_products: data.first_products ? data.first_products.reduce((prev,curr) => [...prev, {
            id: curr.id,
            slug: curr.slug,
            translate: {
              name: get(curr.translate, 'name')
            },
            name: curr.name,
            quantity: curr.quantity
          }], []) : []
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error('API request failed');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Извините, произошла ошибка при отправке сообщения. Попробуйте еще раз.',
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Filter recommended products by unique categories
  const getUniqueProductsByCategory = (products: RecommendedProduct[]) => {
    const seenCategories = new Set<number>();
    return products.filter(product => {
      // Try both possible structures: direct categories or nested product.categories
      const categoryId = product.categories?.[0]?.id || product.product?.categories?.[0]?.id;
      if (categoryId && !seenCategories.has(categoryId)) {
        seenCategories.add(categoryId);
        return true;
      }
      return false;
    });
  };

  return (
      <>
        <style jsx>{`
          @keyframes shadow-pulse {
            0% {
              box-shadow: 0 0 0 0 rgba(255, 77, 109, 0.7);
            }
            70% {
              box-shadow: 0 0 0 10px rgba(255, 77, 109, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(255, 77, 109, 0);
            }
          }
        `}</style>
        {/* Fixed Chat Button */}
        {!selectedShop && (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-20 right-6 z-50 bg-[#ff4d6d] hover:bg-[#ff4d6d]/90 text-white w-[60px] h-[60px] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group cursor-pointer animate-pulse flex items-center justify-center"
                style={{
                  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite, shadow-pulse 2s ease-in-out infinite'
                }}
                aria-label="AI Chat"
            >
              <Image
                  src="/ai-technology.svg"
                  alt="AI Chat"
                  width={34}
                  height={34}
                  className="w-7 h-7"
              />
              <div className="absolute bg-blue-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-semibold" style={{ right: '-5px', top: '-5px' }}>
                AI
              </div>
            </button>
        )}

        {/* Chat Modal */}
        {isOpen && (
            <div className="fixed inset-0 z-50 flex items-end justify-end p-0 sm:p-4 sm:p-6">
              {/* Backdrop */}
              <div
                  className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                  onClick={() => setIsOpen(false)}
              />

              {/* Chat Window */}
              <div className="relative bg-white rounded-none sm:rounded-2xl shadow-2xl w-full max-w-md h-screen sm:h-[600px] flex flex-col animate-in slide-in-from-bottom-4 duration-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-primary/90 text-white p-4 rounded-t-none sm:rounded-t-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">AI Assistant</h3>
                      <p className="text-xs text-white/80 flex items-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                        Онлайн
                      </p>
                    </div>
                  </div>
                  <button
                      onClick={() => setIsOpen(false)}
                      className="text-white/80 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                  {messages.map((msg) => (
                      <div
                          key={msg.id}
                          className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                            className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                                msg.isUser
                                    ? 'bg-gradient-to-r from-primary to-primary/90 text-white'
                                    : 'bg-white text-gray-800 shadow-sm border'
                            }`}
                        >
                          {msg.image && (
                              <div className="mb-2">
                                <img
                                    src={msg.image}
                                    alt="Sent image"
                                    className="max-w-full h-auto rounded-lg"
                                />
                              </div>
                          )}
                          {msg.text && <p className="text-sm leading-relaxed chat-message" dangerouslySetInnerHTML={{__html: msg.text}}></p>}

                          {/* First Products */}
                          {msg.first_products && msg.first_products.length > 0 && (() => {
                            const displayFirstProducts = msg.first_products.slice(0, 5);
                            const remainingFirstCount = msg.first_products.length - displayFirstProducts.length;

                            return (
                              <div className="mt-3">
                                <p className="text-xs font-medium text-gray-600 mb-2">Популярные товары:</p>
                                <div className="flex flex-wrap gap-1">
                                  {displayFirstProducts.map((recProduct, index) => (
                                      <Link
                                          key={recProduct.id || index}
                                          href={`/products/detail/${recProduct.slug}`}
                                          onClick={() => setIsOpen(false)}
                                          className="inline-block bg-green-100 hover:bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full transition-colors duration-200 hover:shadow-sm"
                                      >
                                          {recProduct.translate?.name || recProduct.name}
                                      </Link>
                                  ))}
                                  {remainingFirstCount > 0 && (
                                      <div className='w-full'>
                                        <Link
                                          href={`/products?ids=${msg.first_products.map(p => p.id).join(',')}`}
                                          onClick={() => setIsOpen(false)}
                                          className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full transition-colors duration-200 hover:shadow-sm"
                                      >
                                          Посмотреть + {remainingFirstCount} популярных товаров
                                        </Link>
                                      </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}

                          {/* Recommended Products */}
                          {msg.recommended_products && msg.recommended_products.length > 0 && (() => {
                            // Debug: log the structure
                            const uniqueProducts = getUniqueProductsByCategory(msg.recommended_products);
                            // If no unique products found, show all products
                            const displayProducts = uniqueProducts.length > 0 ? uniqueProducts.slice(0, 8) : msg.recommended_products.slice(0, 8);
                            const remainingCount = msg.recommended_products.length - displayProducts.length;
                            return (
                                <div className="mt-3">
                                  {remainingCount > 0 && (
                                      <div className='w-full'>
                                        <Link
                                            href={`/products?ids=${[
                                              ...msg.recommended_products.map(p => p.id),
                                              ...(msg.first_products ? msg.first_products.map(p => p.id) : [])
                                            ].join(',')}`}
                                            onClick={() => setIsOpen(false)}
                                            className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full transition-colors duration-200 hover:shadow-sm"
                                        >
                                          Посмотреть все товары
                                        </Link>
                                      </div>
                                  )}
                                </div>
                            );
                          })()}

                          <p className={`text-xs mt-1 ${
                              msg.isUser ? 'text-white/70' : 'text-gray-500'
                          }`}>
                            {formatTime(msg.timestamp)}
                          </p>
                        </div>
                      </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-white text-gray-800 shadow-sm border rounded-2xl px-4 py-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="px-4 py-2 bg-white border-t">
                  <div className="flex space-x-2">
                    <button className="flex items-center space-x-2 text-xs text-gray-600 hover:text-primary transition-colors bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full">
                      <Phone className="w-3 h-3" />
                      <span>Звонок</span>
                    </button>
                    <button className="flex items-center space-x-2 text-xs text-gray-600 hover:text-primary transition-colors bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full">
                      <Mail className="w-3 h-3" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 bg-white border-t">
                  {selectedImage && (
                      <div className="mb-3 relative">
                        <img
                            src={selectedImage}
                            alt="Selected"
                            className="max-w-[200px] h-auto rounded-lg"
                        />
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageSelect}
                        accept="image/*"
                        className="hidden"
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 text-gray-500 hover:text-primary transition-colors"
                    >
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <div className="flex-1">
                  <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Введите сообщение..."
                      className="w-full resize-none border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors block"
                      rows={1}
                      style={{ minHeight: '48px', maxHeight: '120px' }}
                  />
                    </div>
                    <button
                        onClick={handleSendMessage}
                        disabled={!message.trim() && !selectedImage}
                        className="bg-gradient-to-r from-primary to-primary/90 text-white p-3 rounded-full hover:from-primary/90 hover:to-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
        )}
      </>
  );
};

export default ChatWidget;

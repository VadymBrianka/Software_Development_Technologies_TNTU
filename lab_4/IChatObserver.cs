using System;
using System.Collections.Generic;
using System.Text;

namespace lab_4
{
    //Патерн Observer

    // Інтерфейс спостерігача (Користувача)
    public interface IChatObserver
    {
        void ReceiveNotification(string chatName, string message);
    }

    // Конкретний спостерігач
    public class ChatUser : IChatObserver
    {
        public string Name { get; private set; }

        public ChatUser(string name)
        {
            Name = name;
        }

        public void ReceiveNotification(string chatName, string message)
        {
            Console.WriteLine($"[Сповіщення для {Name}] Нове повідомлення у чаті '{chatName}': {message}");
        }
    }

    // Суб'єкт (Чат)
    public class ChatRoom
    {
        private readonly string _chatName;
        private readonly List<IChatObserver> _subscribers = new List<IChatObserver>();

        public ChatRoom(string chatName)
        {
            _chatName = chatName;
        }

        public void Subscribe(IChatObserver observer)
        {
            _subscribers.Add(observer);
            Console.WriteLine($"{((ChatUser)observer).Name} приєднався до чату '{_chatName}'.");
        }

        public void Unsubscribe(IChatObserver observer)
        {
            _subscribers.Remove(observer);
            Console.WriteLine($"{((ChatUser)observer).Name} покинув чат '{_chatName}'.");
        }

        public void SendMessage(string message)
        {
            Console.WriteLine($"\n--- Чат '{_chatName}': відправка повідомлення ---");
            foreach (var subscriber in _subscribers)
            {
                subscriber.ReceiveNotification(_chatName, message);
            }
        }
    }
}

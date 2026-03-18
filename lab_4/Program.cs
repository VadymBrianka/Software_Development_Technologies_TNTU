using System;
using System.IO;

namespace lab_4
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            // --- Тестування Singleton ---
            Console.WriteLine("=== SINGLETON ===");
            Logger logger1 = Logger.Instance;
            Logger logger2 = Logger.Instance;
            logger1.Log("Систему запущено.");
            Console.WriteLine($"Чи є logger1 та logger2 одним об'єктом? {ReferenceEquals(logger1, logger2)}\n");

            // --- Тестування Adapter ---
            Console.WriteLine("=== ADAPTER ===");
            ITextReader jsonReader = new JsonAdapter();
            ITextReader xmlReader = new XmlAdapter();

            logger1.Log("Читання даних через адаптери:");
            Console.WriteLine(jsonReader.ReadText());
            Console.WriteLine(xmlReader.ReadText());
            Console.WriteLine();

            // --- Тестування Observer ---
            Console.WriteLine("=== OBSERVER ===");
            ChatRoom devChat = new ChatRoom("Розробники");

            ChatUser user1 = new ChatUser("Олександр");
            ChatUser user2 = new ChatUser("Марія");

            devChat.Subscribe(user1);
            devChat.Subscribe(user2);

            devChat.SendMessage("Усім привіт! Завтра реліз.");

            devChat.Unsubscribe(user1);
            devChat.SendMessage("Маріє, ти встигаєш закрити таски?");

            //Кінець виконання программ(Очікує натискання клавіші)
            Console.ReadLine();
        }
    }
}
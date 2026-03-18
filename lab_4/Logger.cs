using System;
using System.Collections.Generic;
using System.Text;

namespace lab_4
{
    // Патерн Singleton
    public class Logger
    {
        private static Logger _instance;
        private static readonly object _lock = new object();

        // Приватний конструктор забороняє створення екземплярів через new
        private Logger() { }

        public static Logger Instance
        {
            get
            {
                // Потокобезпечна реалізація
                lock (_lock)
                {
                    if (_instance == null)
                    {
                        _instance = new Logger();
                    }
                    return _instance;
                }
            }
        }

        public void Log(string message)
        {
            Console.WriteLine($"[{DateTime.Now:HH:mm:ss}] LOG: {message}");
        }
    }
}

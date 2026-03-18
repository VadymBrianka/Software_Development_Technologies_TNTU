using System;
using System.Collections.Generic;
using System.Text;

namespace lab_4
{
    //Патерн Adapter 

    // Загальний інтерфейс, який очікує клієнт
    public interface ITextReader
    {
        string ReadText();
    }

    // Сторонній клас для роботи з JSON (несумісний інтерфейс)
    public class JsonService
    {
        public string GetJsonData()
        {
            return "{ \"status\": \"success\", \"format\": \"JSON\" }";
        }
    }

    // Сторонній клас для роботи з XML (несумісний інтерфейс)
    public class XmlService
    {
        public string FetchXmlNode()
        {
            return "<data><status>success</status><format>XML</format></data>";
        }
    }

    // Адаптер для JSON
    public class JsonAdapter : ITextReader
    {
        private readonly JsonService _jsonService = new JsonService();

        public string ReadText()
        {
            return $"Адаптовано з JSON: {_jsonService.GetJsonData()}";
        }
    }

    // Адаптер для XML
    public class XmlAdapter : ITextReader
    {
        private readonly XmlService _xmlService = new XmlService();

        public string ReadText()
        {
            return $"Адаптовано з XML: {_xmlService.FetchXmlNode()}";
        }
    }
}

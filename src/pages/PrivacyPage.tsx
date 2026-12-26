import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Политика обработки персональных данных</h1>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
        <p className="text-sm text-yellow-800">
          <strong>Внимание:</strong> Данный документ является заглушкой. Финальная редакция будет подготовлена в соответствии с требованиями 152-ФЗ после консультации с юристом.
        </p>
      </div>

      <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">1. Общие положения</h2>
          <p>
            Настоящая Политика определяет порядок обработки персональных данных пользователей 
            сайта stroymarket.ru (далее — «Сайт») и меры по обеспечению безопасности персональных данных.
          </p>
          <p>
            Оператор персональных данных: ИП Иванов И.И. (ИНН 123456789012).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">2. Какие данные мы собираем</h2>
          <p>Мы собираем следующие персональные данные:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Фамилия, имя, отчество</li>
            <li>Контактный телефон</li>
            <li>Адрес электронной почты</li>
            <li>Адрес доставки</li>
            <li>Для юридических лиц: наименование компании, ИНН</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">3. Цели обработки</h2>
          <p>Персональные данные обрабатываются для:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Оформления и исполнения заказов</li>
            <li>Связи с пользователем (подтверждение заказа, информирование о статусе)</li>
            <li>Доставки товаров</li>
            <li>Выполнения требований законодательства РФ</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">4. Правовые основания</h2>
          <p>
            Обработка персональных данных осуществляется на основании:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных»</li>
            <li>Согласия пользователя на обработку персональных данных</li>
            <li>Договора купли-продажи (оферты)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">5. Передача данных третьим лицам</h2>
          <p>
            Мы не передаём персональные данные третьим лицам, за исключением случаев:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Передача логистическим компаниям для доставки заказа</li>
            <li>Передача платёжным системам для обработки оплаты</li>
            <li>Требования законодательства РФ</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">6. Безопасность</h2>
          <p>
            Мы принимаем необходимые организационные и технические меры для защиты персональных данных 
            от неправомерного или случайного доступа, уничтожения, изменения, блокирования, копирования, 
            распространения.
          </p>
          <p>
            Платёжные данные (номера карт) не хранятся на наших серверах и обрабатываются 
            исключительно платёжными провайдерами.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">7. Права пользователя</h2>
          <p>Пользователь имеет право:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Получить информацию о своих персональных данных</li>
            <li>Требовать уточнения, блокирования или уничтожения данных</li>
            <li>Отозвать согласие на обработку данных</li>
            <li>Обратиться с жалобой в Роскомнадзор</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">8. Контакты</h2>
          <p>
            По вопросам обработки персональных данных обращайтесь:<br />
            Email: info@stroymarket.ru<br />
            Телефон: +7 (800) 555-35-35<br />
            Адрес: г. Москва, ул. Строителей, д. 15
          </p>
        </section>
      </div>
    </div>
  );
}

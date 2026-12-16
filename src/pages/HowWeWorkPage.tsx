import React from 'react';
import { Truck, CreditCard, Shield, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function HowWeWorkPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Как мы работаем</h1>
      <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
        Мы поставляем строительные и отделочные материалы напрямую из Китая. 
        Ниже — подробное описание процесса, чтобы вы понимали, как формируется цена и сроки.
      </p>

      {/* Process */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Процесс заказа</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Выбор и оформление', desc: 'Вы выбираете товары на сайте, оформляете заказ и указываете адрес доставки. На этом этапе цена и срок — ориентировочные.' },
            { step: '2', title: 'Подтверждение менеджером', desc: 'Менеджер связывается с вами, подтверждает актуальную цену, наличие у поставщика и точный срок доставки. Если что-то изменилось — согласуем замену или возврат.' },
            { step: '3', title: 'Оплата', desc: 'После подтверждения вы вносите 100% предоплату. Оплата принимается через безопасный эквайринг или по счёту для юрлиц.' },
            { step: '4', title: 'Закупка у поставщика', desc: 'Мы размещаем заказ у китайского поставщика. Все товары проходят проверку качества перед отправкой.' },
            { step: '5', title: 'Доставка', desc: 'Груз следует по маршруту: фабрика → склад в Китае → карго/контейнер → Россия → доставка до вашего адреса.' },
            { step: '6', title: 'Получение', desc: 'Вы получаете товар. При обнаружении брака — решаем вопрос по регламенту (см. ниже).' },
          ].map(item => (
            <div key={item.step} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center shrink-0 text-sm font-bold">
                {item.step}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Truck size={24} className="text-primary-600" /> Доставка
        </h2>
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Сроки</h3>
            <p className="text-sm text-gray-600">
              Ориентировочный срок поставки указан на карточке каждого товара (обычно 14–30 дней). 
              Точный срок зависит от наличия на складе поставщика, логистики и таможенного оформления. 
              Возможна задержка на 1–2 недели — мы предупреждаем заранее.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">География</h3>
            <p className="text-sm text-gray-600">
              Доставляем по всей России. Стоимость и способ доставки рассчитываются индивидуально 
              после оформления заказа (зависит от веса, объёма и города).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Стоимость доставки</h3>
            <p className="text-sm text-gray-600">
              Стоимость доставки не включена в цену товара и рассчитывается отдельно. 
              Менеджер сообщит точную сумму до оплаты.
            </p>
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <CreditCard size={24} className="text-primary-600" /> Оплата
        </h2>
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">100% предоплата</h3>
            <p className="text-sm text-gray-600">
              Все заказы принимаются по 100% предоплате. Это связано с тем, что товар закупается 
              специально под ваш заказ у иностранного поставщика.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Способы оплаты</h3>
            <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
              <li>Банковская карта (Visa, Mastercard, МИР) — через защищённый платёжный шлюз</li>
              <li>Безналичный расчёт по счёту — для юридических лиц и ИП</li>
              <li>Перевод на расчётный счёт</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Документы</h3>
            <p className="text-sm text-gray-600">
              Для физлиц — чек/слип. Для юрлиц и ИП — полный пакет: договор, счёт, УПД.
            </p>
          </div>
        </div>
      </section>

      {/* Quality & defects */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Shield size={24} className="text-primary-600" /> Качество и брак
        </h2>
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Контроль качества</h3>
            <p className="text-sm text-gray-600">
              Мы проверяем каждую партию перед отправкой из Китая. Фотоотчёт предоставляется по запросу.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Если обнаружен брак</h3>
            <p className="text-sm text-gray-600">
              При получении товара проверьте целостность и соответствие заказу. Если обнаружен брак 
              или несоответствие — свяжитесь с нами в течение 3 дней. Мы организуем замену за свой счёт 
              или вернём деньги за дефектные позиции.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Гарантия</h3>
            <p className="text-sm text-gray-600">
              На товары действует гарантия производителя (указана в карточке товара). 
              Гарантийные случаи рассматриваются индивидуально.
            </p>
          </div>
        </div>
      </section>

      {/* Important notice */}
      <section className="mb-12">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-2">Важно знать</h3>
              <ul className="text-sm text-amber-800 space-y-2">
                <li>• Цена на сайте ориентировочная и подтверждается менеджером после оформления заказа.</li>
                <li>• Срок поставки — ориентировочный. Возможна задержка на 1–2 недели.</li>
                <li>• Товар не возвращается и не обменивается, если он надлежащего качества (согласно законодательству РФ для товаров, ввозимых под заказ).</li>
                <li>• Оттенок и текстура материалов могут незначительно отличаться от фото (особенно натуральные материалы: камень, дерево, мрамор).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts CTA */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Остались вопросы?</h2>
        <p className="text-gray-600 mb-4">Свяжитесь с нами — ответим на все вопросы</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="tel:+78005553535" className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm">
            +7 (800) 555-35-35
          </a>
          <a href="/contacts" className="px-5 py-2.5 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm">
            Написать нам
          </a>
        </div>
      </div>
    </div>
  );
}

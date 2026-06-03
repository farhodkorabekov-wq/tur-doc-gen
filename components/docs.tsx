// @ts-nocheck
"use client"
import { useState, useRef, useEffect } from "react";

const initialForm = {
  // Компания
  companyName: "ALMAZ TOUR",
  companyAddress: "г. Ош, Кыргызская Республика",
  companyPhone: "+996 (552) 888-701",
  companyEmail: "vip@almaztour.kg",
  companyLicense: "LIC-2015-KG",
  inn: "02611202510190",

  // Агент
  agentName: "OOO AMIRXAN TRAVEL",
  agentCountry: "Узбекистан",
  agentPhone: "+998 90 000 00 00",
  agentEmail: "agent@amirxan.uz",

  // Турист
  touristName: "KHOJIAKBAROVA MASHKURA MUZAFFAR KIZI",
  touristDOB: "20.09.2004",
  touristPassport: "FA 7414852",
  touristCount: "1",

  // Тур
  voucherNo: "V-001",
  country: "Узбекистан",
  city: "Самарканд, Бухара, Хива",
  hotel: "Lotte City Hotel Tashkent Palace",
  roomType: "DBL",
  mealType: "BB",
  checkIn: "2026-05-10",
  checkOut: "2026-05-17",
  transferType: "Аэропорт – Отель – Аэропорт (групповой)",

  // Цены
  pricePerPerson: "350",
  currency: "USD",
  exchangeRate: "12800",

  invoiceNo: "INV-001",
  actNo: "ACT-001",
  contractNo: "CTR-001",
  contractDate: "10.05.2026",
};

const TABS = [
  { id: "voucher", label: "🎫 Ваучер" },
  { id: "contract", label: "📋 Договор" },
  { id: "invoice", label: "🧾 Инвойс" },
  { id: "act", label: "✅ Акт" },
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("ru-RU");
}

function DocLogo() {
  return (
    <img
      src="/almaz-logo.png"
      alt="AlmazTour"
      style={{ height: 64, width: "auto", objectFit: "contain" }}
    />
  );
}

function VoucherDoc({ f }) {
  const nights =
    f.checkIn && f.checkOut
      ? Math.round(
          (new Date(f.checkOut) - new Date(f.checkIn)) / (1000 * 60 * 60 * 24)
        )
      : "—";
  return (
    <div style={docStyle}>
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <DocLogo />
          <div>
            <div style={logoText}>{f.companyName}</div>
            <div style={subLogo}>Принимающий туроператор</div>
          </div>
        </div>
        <div style={voucherBadge}>
          <div style={{ fontSize: 11, opacity: 0.8 }}>ВАУЧЕР №</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>
            {f.voucherNo}
          </div>
        </div>
      </div>

      <div style={sectionBar}>📋 ИНФОРМАЦИЯ О ЗАКАЗЕ</div>
      <div style={gridTwo}>
        <InfoRow label="Страна" value={f.country} />
        <InfoRow label="Город/Маршрут" value={f.city} />
        <InfoRow label="Отель" value={f.hotel} />
        <InfoRow label="Тип номера" value={f.roomType} />
        <InfoRow
          label="Период"
          value={`${formatDate(f.checkIn)} – ${formatDate(f.checkOut)} (${nights} ночей)`}
        />
        <InfoRow label="Питание" value={f.mealType} />
        <InfoRow label="Тип размещения" value={`1/${f.touristCount} ${f.roomType}`} />
        <InfoRow label="Агентство" value={f.agentName} />
      </div>

      <div style={sectionBar}>👤 СПИСОК ТУРИСТОВ</div>
      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#1a3a5c", color: "#fff" }}>
            <Th>ФИО туриста</Th><Th>Дата рождения</Th><Th>Паспорт</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>{f.touristName}</Td><Td>{f.touristDOB}</Td><Td>{f.touristPassport}</Td>
          </tr>
        </tbody>
      </table>

      <div style={noticeBox}>
        ℹ️ Информацию о времени обратного трансфера можно получить после 20:00 на ресепшене отеля или по горячей линии.
      </div>

      <div style={footerDoc}>
        <div>📞 {f.companyPhone}</div>
        <div>✉️ {f.companyEmail}</div>
        <div>Лицензия: {f.companyLicense}</div>
      </div>
    </div>
  );
}

function ContractDoc({ f }) {
  const totalUSD = parseInt(f.pricePerPerson || 0) * parseInt(f.touristCount || 1);
  const totalUZS = totalUSD * parseInt(f.exchangeRate || 12800);
  return (
    <div style={docStyle}>
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <DocLogo />
          <div>
            <div style={logoText}>{f.companyName}</div>
            <div style={subLogo}>Принимающий туроператор</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, color: "#1a3a5c", fontWeight: 700 }}>ДОГОВОР № {f.contractNo}</div>
          <div style={{ fontSize: 12, color: "#666" }}>от {f.contractDate}</div>
        </div>
      </div>

      <div style={{ textAlign: "center", margin: "16px 0 12px", fontWeight: 700, fontSize: 15, color: "#1a3a5c" }}>
        ДОГОВОР НА ОКАЗАНИЕ ТУРИСТИЧЕСКИХ УСЛУГ
      </div>

      <p style={paraStyle}>
        <b>{f.companyName}</b>, именуемый в дальнейшем «Туроператор», в лице директора, действующего на основании Устава, с одной стороны, и <b>{f.agentName}</b>, именуемый в дальнейшем «Агент», с другой стороны, заключили настоящий Договор о нижеследующем:
      </p>

      <div style={sectionBar}>1. ПРЕДМЕТ ДОГОВОРА</div>
      <p style={paraStyle}>
        1.1. Туроператор обязуется оказать Агенту туристические услуги для туристов Агента на территории Республики Узбекистан согласно условиям настоящего договора.
      </p>
      <p style={paraStyle}>
        1.2. Маршрут: <b>{f.city}</b>, страна: <b>{f.country}</b>.
      </p>
      <p style={paraStyle}>
        1.3. Период обслуживания: с <b>{formatDate(f.checkIn)}</b> по <b>{formatDate(f.checkOut)}</b>.
      </p>

      <div style={sectionBar}>2. УСЛУГИ</div>
      <p style={paraStyle}>Туроператор обязуется предоставить следующие услуги:</p>
      <ul style={{ paddingLeft: 20, fontSize: 12, lineHeight: 1.8 }}>
        <li>Размещение в отеле <b>{f.hotel}</b> (тип номера: {f.roomType}, питание: {f.mealType})</li>
        <li>Трансфер: {f.transferType}</li>
        <li>Сопровождение гида</li>
        <li>Экскурсионная программа согласно туру</li>
      </ul>

      <div style={sectionBar}>3. СТОИМОСТЬ И ПОРЯДОК ОПЛАТЫ</div>
      <div style={gridTwo}>
        <InfoRow label="Стоимость на 1 чел." value={`${f.pricePerPerson} ${f.currency}`} />
        <InfoRow label="Количество туристов" value={f.touristCount} />
        <InfoRow label="Итого" value={`${totalUSD} ${f.currency} / ${totalUZS.toLocaleString("ru-RU")} UZS`} />
        <InfoRow label="Курс обмена" value={`1 ${f.currency} = ${parseInt(f.exchangeRate).toLocaleString("ru-RU")} UZS`} />
      </div>
      <p style={paraStyle}>
        3.1. Оплата производится в течение 3 (трёх) банковских дней с момента подписания настоящего договора.
      </p>

      <div style={sectionBar}>4. РЕКВИЗИТЫ ТУРОПЕРАТОРА</div>
      <div style={gridTwo}>
        <InfoRow label="Компания" value={f.companyName} />
        <InfoRow label="ИНН" value={f.inn} />
        <InfoRow label="Адрес" value={f.companyAddress} />
      </div>

      <div style={sectionBar}>5. РЕКВИЗИТЫ АГЕНТА</div>
      <div style={gridTwo}>
        <InfoRow label="Агентство" value={f.agentName} />
        <InfoRow label="Страна" value={f.agentCountry} />
        <InfoRow label="Телефон" value={f.agentPhone} />
        <InfoRow label="Email" value={f.agentEmail} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 20 }}>
        <div style={signBox}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>ТУРОПЕРАТОР</div>
          <div style={{ fontSize: 11, color: "#666" }}>{f.companyName}</div>
          <div style={{ marginTop: 30, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>Подпись / Печать</div>
        </div>
        <div style={signBox}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>АГЕНТ</div>
          <div style={{ fontSize: 11, color: "#666" }}>{f.agentName}</div>
          <div style={{ marginTop: 30, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>Подпись / Печать</div>
        </div>
      </div>
    </div>
  );
}

function InvoiceDoc({ f }) {
  const totalUSD = parseInt(f.pricePerPerson || 0) * parseInt(f.touristCount || 1);
  const totalUZS = totalUSD * parseInt(f.exchangeRate || 12800);
  const nights = f.checkIn && f.checkOut
    ? Math.round((new Date(f.checkOut) - new Date(f.checkIn)) / (1000 * 60 * 60 * 24))
    : 1;

  return (
    <div style={docStyle}>
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <DocLogo />
          <div>
            <div style={logoText}>{f.companyName}</div>
            <div style={subLogo}>{f.companyAddress}</div>
            <div style={subLogo}>ИНН: {f.inn}</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={voucherBadge}>
            <div style={{ fontSize: 10, opacity: 0.8 }}>СЧЁТ-ФАКТУРА №</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{f.invoiceNo}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", margin: "12px 0", fontSize: 12 }}>
        <div><b>Поставщик:</b> {f.companyName}</div>
        <div><b>Дата:</b> {formatDate(f.checkIn)}</div>
      </div>
      <div style={{ fontSize: 12, marginBottom: 12 }}>
        <b>Покупатель:</b> {f.agentName} | {f.agentCountry} | {f.agentPhone}
      </div>

      <div style={sectionBar}>ТУРИСТИЧЕСКИЕ УСЛУГИ</div>
      <table style={{ ...tableStyle, marginBottom: 0 }}>
        <thead>
          <tr style={{ background: "#1a3a5c", color: "#fff" }}>
            <Th>№</Th>
            <Th>Наименование услуги</Th>
            <Th>Ед.</Th>
            <Th>Кол-во</Th>
            <Th>Цена ({f.currency})</Th>
            <Th>Сумма ({f.currency})</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>1</Td>
            <Td>Размещение в отеле {f.hotel} ({f.roomType}/{f.mealType})</Td>
            <Td>ночь</Td>
            <Td>{nights}</Td>
            <Td>{(totalUSD / nights).toFixed(0)}</Td>
            <Td>{totalUSD}</Td>
          </tr>
          <tr style={{ background: "#f8faff" }}>
            <Td>2</Td>
            <Td>Трансфер: {f.transferType}</Td>
            <Td>раз</Td>
            <Td>2</Td>
            <Td>—</Td>
            <Td>включено</Td>
          </tr>
          <tr>
            <Td>3</Td>
            <Td>Экскурсионное обслуживание</Td>
            <Td>тур</Td>
            <Td>1</Td>
            <Td>—</Td>
            <Td>включено</Td>
          </tr>
        </tbody>
      </table>

      <div style={totalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span>Итого ({f.currency}):</span>
          <b>{totalUSD} {f.currency}</b>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12, color: "#666" }}>
          <span>Курс: 1 {f.currency} = {parseInt(f.exchangeRate).toLocaleString("ru-RU")} UZS</span>
          <span>{totalUZS.toLocaleString("ru-RU")} UZS</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "2px solid #1a3a5c", fontWeight: 700, fontSize: 14, color: "#1a3a5c" }}>
          <span>К ОПЛАТЕ:</span>
          <span>{totalUSD} {f.currency}</span>
        </div>
      </div>

      <div style={sectionBar}>РЕКВИЗИТЫ ДЛЯ ОПЛАТЫ</div>
      <div style={gridTwo}>
        <InfoRow label="ИНН" value={f.inn} />
        <InfoRow label="Адрес" value={f.companyAddress} />
      </div>

      <div style={noticeBox}>
        ⚠️ Данный счёт является основанием для оплаты. Оплата подтверждает согласие с условиями договора № {f.contractNo}.
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <div style={signBox}>
          <div style={{ fontWeight: 700 }}>Директор</div>
          <div style={{ marginTop: 24, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>________________ / ФИО</div>
        </div>
        <div style={signBox}>
          <div style={{ fontWeight: 700 }}>Главный бухгалтер</div>
          <div style={{ marginTop: 24, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>________________ / ФИО</div>
        </div>
      </div>
    </div>
  );
}

function ActDoc({ f }) {
  const totalUSD = parseInt(f.pricePerPerson || 0) * parseInt(f.touristCount || 1);
  const totalUZS = totalUSD * parseInt(f.exchangeRate || 12800);
  return (
    <div style={docStyle}>
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <DocLogo />
          <div>
            <div style={logoText}>{f.companyName}</div>
            <div style={subLogo}>Принимающий туроператор</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, color: "#1a3a5c", fontWeight: 700 }}>АКТ № {f.actNo}</div>
          <div style={{ fontSize: 12, color: "#666" }}>от {formatDate(f.checkOut)}</div>
        </div>
      </div>

      <div style={{ textAlign: "center", margin: "16px 0 12px", fontWeight: 700, fontSize: 15, color: "#1a3a5c" }}>
        АКТ ВЫПОЛНЕННЫХ РАБОТ (ОКАЗАННЫХ УСЛУГ)
      </div>

      <p style={paraStyle}>
        <b>{f.companyName}</b> (Исполнитель) и <b>{f.agentName}</b> (Заказчик) составили настоящий акт о том, что Исполнитель в полном объёме оказал туристические услуги согласно договору № <b>{f.contractNo}</b> от <b>{f.contractDate}</b>.
      </p>

      <div style={sectionBar}>ОКАЗАННЫЕ УСЛУГИ</div>
      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#1a3a5c", color: "#fff" }}>
            <Th>№</Th>
            <Th>Наименование услуги</Th>
            <Th>Период</Th>
            <Th>Статус</Th>
          </tr>
        </thead>
        <tbody>
          {[
            [`Размещение: ${f.hotel} (${f.roomType}/${f.mealType})`, `${formatDate(f.checkIn)} – ${formatDate(f.checkOut)}`],
            [`Трансфер: ${f.transferType}`, f.flightInDate],
            ["Экскурсионная программа", `${formatDate(f.checkIn)} – ${formatDate(f.checkOut)}`],
            ["Сопровождение гида", `${formatDate(f.checkIn)} – ${formatDate(f.checkOut)}`],
          ].map(([name, period], i) => (
            <tr key={i} style={i % 2 === 1 ? { background: "#f8faff" } : {}}>
              <Td>{i + 1}</Td>
              <Td>{name}</Td>
              <Td>{period}</Td>
              <Td><span style={{ color: "#16a34a", fontWeight: 700 }}>✓ Выполнено</span></Td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={sectionBar}>ТУРИСТЫ</div>
      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#1a3a5c", color: "#fff" }}>
            <Th>ФИО</Th><Th>Дата рождения</Th><Th>Паспорт</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>{f.touristName}</Td><Td>{f.touristDOB}</Td><Td>{f.touristPassport}</Td>
          </tr>
        </tbody>
      </table>

      <div style={totalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 14, color: "#1a3a5c" }}>
          <span>Общая стоимость оказанных услуг:</span>
          <span>{totalUSD} {f.currency} / {totalUZS.toLocaleString("ru-RU")} UZS</span>
        </div>
      </div>

      <p style={{ ...paraStyle, marginTop: 16 }}>
        Стороны подтверждают, что услуги оказаны в полном объёме, в установленные сроки и надлежащего качества. Претензий не имеется.
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 20 }}>
        <div style={signBox}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>ИСПОЛНИТЕЛЬ</div>
          <div style={{ fontSize: 11, color: "#555" }}>{f.companyName}</div>
          <div style={{ fontSize: 11, color: "#555" }}>{f.companyPhone}</div>
          <div style={{ marginTop: 28, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>Подпись / Печать</div>
        </div>
        <div style={signBox}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>ЗАКАЗЧИК</div>
          <div style={{ fontSize: 11, color: "#555" }}>{f.agentName}</div>
          <div style={{ fontSize: 11, color: "#555" }}>{f.agentPhone}</div>
          <div style={{ marginTop: 28, borderTop: "1px solid #ccc", paddingTop: 4, fontSize: 11 }}>Подпись / Печать</div>
        </div>
      </div>
    </div>
  );
}

// Shared sub-components
const InfoRow = ({ label, value }) => (
  <div style={{ marginBottom: 6 }}>
    <span style={{ fontSize: 10, color: "#888", display: "block" }}>{label}</span>
    <span style={{ fontSize: 12, fontWeight: 600, color: "#1a2a3a" }}>{value || "—"}</span>
  </div>
);
const Th = ({ children }) => <th style={{ padding: "8px 10px", textAlign: "left", fontSize: 11, fontWeight: 600 }}>{children}</th>;
const Td = ({ children }) => <td style={{ padding: "7px 10px", fontSize: 11, borderBottom: "1px solid #eee" }}>{children}</td>;

// Shared styles
const docStyle = { fontFamily: "'Georgia', serif", color: "#1a2a3a", fontSize: 12, lineHeight: 1.6 };
const headerStyle = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "3px solid #1a3a5c", paddingBottom: 12, marginBottom: 16 };
const logoText = { fontSize: 18, fontWeight: 800, color: "#1a3a5c", letterSpacing: 0.5 };
const subLogo = { fontSize: 10, color: "#666", marginTop: 2 };
const voucherBadge = { background: "#1a3a5c", color: "#fff", padding: "8px 14px", borderRadius: 6, textAlign: "right" };
const sectionBar = { background: "#e8eef5", color: "#1a3a5c", fontWeight: 700, fontSize: 11, padding: "6px 10px", margin: "14px 0 8px", borderLeft: "4px solid #1a3a5c", letterSpacing: 0.5 };
const tableStyle = { width: "100%", borderCollapse: "collapse", marginBottom: 12, fontSize: 11 };
const noticeBox = { background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 6, padding: "8px 12px", fontSize: 11, color: "#92400e", marginTop: 12 };
const footerDoc = { display: "flex", justifyContent: "space-between", borderTop: "2px solid #1a3a5c", paddingTop: 10, marginTop: 16, fontSize: 11, color: "#555" };
const gridTwo = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 20px", marginBottom: 8 };
const paraStyle = { fontSize: 12, marginBottom: 8, textAlign: "justify" };
const totalBox = { background: "#f0f4fa", border: "1px solid #c5d4e8", borderRadius: 6, padding: "12px 16px", marginTop: 12 };
const signBox = { flex: 1, border: "1px solid #ddd", borderRadius: 6, padding: "12px 16px" };

// Field groups for the form
const FIELD_GROUPS = [
  {
    title: "🏢 Ваша компания",
    fields: [
      { key: "companyName", label: "Название компании" },
      { key: "companyAddress", label: "Адрес" },
      { key: "companyPhone", label: "Телефон" },
      { key: "companyEmail", label: "Email" },
      { key: "companyLicense", label: "Номер лицензии" },
      { key: "inn", label: "ИНН" },
    ],
  },
  {
    title: "🤝 Агент",
    fields: [
      { key: "agentName", label: "Название агентства" },
      { key: "agentCountry", label: "Страна агента" },
      { key: "agentPhone", label: "Телефон агента" },
      { key: "agentEmail", label: "Email агента" },
    ],
  },
  {
    title: "👤 Туристы",
    fields: [
      { key: "touristName", label: "ФИО туриста" },
      { key: "touristDOB", label: "Дата рождения" },
      { key: "touristPassport", label: "Паспорт" },
      { key: "touristCount", label: "Кол-во туристов" },
    ],
  },
  {
    title: "🏨 Тур",
    fields: [
      { key: "voucherNo", label: "Номер ваучера" },
      { key: "country", label: "Страна" },
      { key: "city", label: "Город/Маршрут" },
      { key: "hotel", label: "Отель" },
      { key: "roomType", label: "Тип номера (DBL/SGL/TRPL)" },
      { key: "mealType", label: "Питание (BB/HB/FB/AI)" },
      { key: "checkIn", label: "Дата заезда", type: "date" },
      { key: "checkOut", label: "Дата выезда", type: "date" },
      { key: "transferType", label: "Трансфер" },
    ],
  },
  {
    title: "💰 Цены и документы",
    fields: [
      { key: "pricePerPerson", label: "Цена на 1 человека" },
      { key: "currency", label: "Валюта (USD/EUR/UZS)" },
      { key: "exchangeRate", label: "Курс к UZS" },
      { key: "contractNo", label: "Номер договора" },
      { key: "contractDate", label: "Дата договора" },
      { key: "invoiceNo", label: "Номер инвойса" },
      { key: "actNo", label: "Номер акта" },
    ],
  },
];

export default function DocsApp() {
  const [form, setForm] = useState(initialForm);
  const [activeTab, setActiveTab] = useState("voucher");
  const [sideOpen, setSideOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const printRef = useRef();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === "checkIn" && value) {
        const [y, m, d] = value.split("-");
        updated.contractDate = `${d}.${m}.${y}`;
      }
      return updated;
    });
  };

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const isContract = activeTab === "contract";
    const w = window.open("", "_blank");
    w.document.write(`
      <html><head><title>${activeTab} - ${form.voucherNo}</title>
      <style>
        @page { margin: ${isContract ? "8mm 10mm" : "15mm"}; }
        body { font-family: Georgia, serif; color: #1a2a3a; padding: 0; font-size: ${isContract ? "10px" : "12px"}; line-height: ${isContract ? "1.4" : "1.6"}; }
        table { width: 100%; border-collapse: collapse; margin-bottom: ${isContract ? "6px" : "12px"}; }
        th { background: #1a3a5c !important; color: white !important; padding: 8px 10px; text-align: left; font-size: 11px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        td { padding: 7px 10px; font-size: 11px; border-bottom: 1px solid #eee; }
        ${isContract ? `
          p { margin: 3px 0 4px !important; font-size: 10px !important; }
          ul { margin: 2px 0 4px !important; padding-left: 16px !important; font-size: 10px !important; line-height: 1.5 !important; }
          img { height: 44px !important; }
          div[style*="margin: 14px"] { margin: 6px 0 4px !important; }
          div[style*="margin: 16px"] { margin: 6px 0 4px !important; }
          div[style*="marginTop: 32"] { margin-top: 10px !important; }
          div[style*="padding: 12px 16px"] { padding: 8px 12px !important; }
          div[style*="marginTop: 30"] { margin-top: 14px !important; }
        ` : ""}
      </style>
      </head><body>${content}</body></html>
    `);
    w.document.close();
    w.print();
  };

  const renderDoc = () => {
    if (activeTab === "voucher") return <VoucherDoc f={form} />;
    if (activeTab === "contract") return <ContractDoc f={form} />;
    if (activeTab === "invoice") return <InvoiceDoc f={form} />;
    if (activeTab === "act") return <ActDoc f={form} />;
  };

  const sidebarContent = (
    <>
      <div style={{ padding: "16px 16px 8px", borderBottom: "1px solid rgba(255,255,255,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 0.5 }}>⚙️ ДАННЫЕ ТУРА</div>
          <div style={{ fontSize: 10, opacity: 0.6, marginTop: 2 }}>Заполните — документы обновятся автоматически</div>
        </div>
        {isMobile && (
          <button onClick={() => setSideOpen(false)} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
        )}
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
        {FIELD_GROUPS.map((group) => (
          <div key={group.title} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#a8c4e0", marginBottom: 8, letterSpacing: 0.5 }}>
              {group.title}
            </div>
            {group.fields.map((field) => (
              <div key={field.key} style={{ marginBottom: 8 }}>
                <label style={{ fontSize: 10, color: "#7fb0d0", display: "block", marginBottom: 2 }}>
                  {field.label}
                </label>
                <input
                  type={field.type || "text"}
                  value={form[field.key] ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  style={{
                    width: "100%", boxSizing: "border-box",
                    background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 4, padding: "5px 8px", color: "#fff", fontSize: 11,
                    outline: "none"
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", background: "#f0f4fa" }}>

      {/* Desktop sidebar — sticky */}
      {!isMobile && (
        <div style={{
          width: sideOpen ? 300 : 0, minWidth: sideOpen ? 300 : 0,
          overflow: "hidden", transition: "all 0.3s",
          background: "#1a3a5c", color: "#fff",
          display: "flex", flexDirection: "column",
          position: "sticky", top: 0, height: "100vh", flexShrink: 0,
        }}>
          {sidebarContent}
        </div>
      )}

      {/* Mobile drawer — bottom sheet */}
      {isMobile && sideOpen && (
        <>
          <div
            onClick={() => setSideOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 40 }}
          />
          <div style={{
            position: "fixed", bottom: 0, left: 0, right: 0,
            height: "75vh", zIndex: 50,
            background: "#1a3a5c", color: "#fff",
            display: "flex", flexDirection: "column",
            borderRadius: "16px 16px 0 0",
            boxShadow: "0 -4px 24px rgba(0,0,0,0.3)",
            transition: "transform 0.3s",
          }}>
            {sidebarContent}
          </div>
        </>
      )}

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar — sticky */}
        <div style={{
          background: "#fff", borderBottom: "1px solid #dde5f0",
          display: "flex", alignItems: "center", padding: "10px 16px", gap: 8,
          position: "sticky", top: 0, zIndex: 30,
          flexWrap: isMobile ? "wrap" : "nowrap",
        }}>
          <button
            onClick={() => setSideOpen(!sideOpen)}
            style={{ background: "#1a3a5c", color: "#fff", border: "none", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 13, whiteSpace: "nowrap" }}
          >
            {sideOpen && !isMobile ? "◀ Скрыть" : "⚙️ Данные"}
          </button>

          <div style={{ display: "flex", gap: 4, flex: 1, flexWrap: "wrap" }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: isMobile ? "5px 8px" : "6px 14px",
                  borderRadius: 6, border: "none", cursor: "pointer",
                  fontSize: isMobile ? 11 : 12, fontWeight: 600, transition: "all 0.2s",
                  background: activeTab === tab.id ? "#1a3a5c" : "#e8eef5",
                  color: activeTab === tab.id ? "#fff" : "#1a3a5c",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={handlePrint}
            style={{
              background: "#16a34a", color: "#fff", border: "none",
              borderRadius: 6, padding: "6px 12px", cursor: "pointer",
              fontSize: isMobile ? 11 : 12, fontWeight: 700, whiteSpace: "nowrap",
            }}
          >
            🖨️ {isMobile ? "Печать" : "Печать / Сохранить"}
          </button>
        </div>

        {/* Document preview */}
        <div style={{ flex: 1, overflow: "auto", padding: isMobile ? "12px" : "20px", display: "flex", justifyContent: "center" }}>
          <div style={{
            background: "#fff", width: "100%", maxWidth: 720,
            borderRadius: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            padding: isMobile ? "16px" : "32px 36px",
          }} ref={printRef}>
            {renderDoc()}
          </div>
        </div>
      </div>
    </div>
  );
}
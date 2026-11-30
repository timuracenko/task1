import type { User, WorkRequest } from '~/types/models'

export const departments = [
  'Разработка',
  'Дизайн',
  'Маркетинг',
  'Отдел продаж',
  'Техподдержка',
  'Финансы',
  'HR',
  'Юридический отдел'
] as const

export const teamMembers: User[] = [
  { id: 'u1', name: 'Анна Смирнова', email: 'a.smirnova@workflow.ru', role: 'admin', avatarColor: '#6366f1' },
  { id: 'u2', name: 'Иван Петров', email: 'i.petrov@workflow.ru', role: 'manager', avatarColor: '#10b981' },
  { id: 'u3', name: 'Мария Козлова', email: 'm.kozlova@workflow.ru', role: 'employee', avatarColor: '#f59e0b' },
  { id: 'u4', name: 'Дмитрий Соколов', email: 'd.sokolov@workflow.ru', role: 'manager', avatarColor: '#ef4444' },
  { id: 'u5', name: 'Елена Волкова', email: 'e.volkova@workflow.ru', role: 'employee', avatarColor: '#8b5cf6' },
  { id: 'u6', name: 'Сергей Морозов', email: 's.morozov@workflow.ru', role: 'manager', avatarColor: '#06b6d4' }
]

/** Безопасный доступ к участнику команды по индексу (строгий TS-режим). */
function teamMember(index: number): User {
  const member = teamMembers[index]
  if (!member) throw new Error(`teamMembers не содержит запись с индексом ${index}`)
  return member
}

const anna = teamMember(0)
const ivan = teamMember(1)
const maria = teamMember(2)
const dmitry = teamMember(3)
const elena = teamMember(4)
const sergey = teamMember(5)

function iso(daysAgo: number, hours = 10): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hours, 0, 0, 0)
  return d.toISOString()
}

function th(daysAhead: number): string {
  const d = new Date()
  d.setDate(d.getDate() + daysAhead)
  d.setHours(18, 0, 0, 0)
  return d.toISOString()
}

export const mockRequests: WorkRequest[] = [
  {
    id: 'r1',
    number: 'REQ-1001',
    title: 'Добавить экспорт отчётов в Excel',
    description: 'Пользователям нужна кнопка экспорта оборотной ведомости и карточки счёта в формат Excel с сохранением форматирования.',
    status: 'in_progress',
    priority: 'urgent',
    assignee: ivan,
    requester: anna,
    createdAt: iso(12),
    updatedAt: iso(2, 15),
    deadline: th(3),
    department: 'Разработка',
    category: 'Улучшение',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(12) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Иван Петров', author: dmitry.name, created_at: iso(11) },
      { id: 't3', type: 'priority_change', title: 'Приоритет повышен до «Критический»', author: anna.name, created_at: iso(5) },
      { id: 't4', type: 'status_change', title: 'Статус изменён на «В работе»', author: ivan.name, created_at: iso(2, 14) }
    ],
    comments: [
      { id: 'c1', author: ivan, text: 'Уточните, все ли отчёты нужно экспортировать или только основные?', created_at: iso(9) },
      { id: 'c2', author: anna, text: 'Только ОСВ и карточку счёта 51 и 60. Формат шапки сохранить как в текущем вью.', created_at: iso(8) },
      { id: 'c3', author: dmitry, text: 'Договорились, ставлю в спринт на следующую неделю.', created_at: iso(5, 12) }
    ]
  },
  {
    id: 'r2',
    number: 'REQ-1002',
    title: 'Починить аутентификацию в мобильном приложении',
    description: 'После обновления пользователи не могут войти в мобильное приложение — сессия сбрасывается при каждом запуске.',
    status: 'open',
    priority: 'high',
    assignee: sergey,
    requester: dmitry,
    createdAt: iso(1),
    updatedAt: iso(1, 11),
    department: 'Разработка',
    category: 'Баг',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: dmitry.name, created_at: iso(1) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Сергей Морозов', author: dmitry.name, created_at: iso(1, 12) }
    ],
    comments: [
      { id: 'c1', author: sergey, text: 'Воспроизводится на iOS и Android. Пробую залогинить лог в приватный канал.', created_at: iso(1, 14) }
    ]
  },
  {
    id: 'r3',
    number: 'REQ-1003',
    title: 'Обновить фирменный шаблон презентаций',
    description: 'Обновить корпоративный шаблон PowerPoint: новые шрифты, цветовая палитра и фирменная обложка.',
    status: 'review',
    priority: 'medium',
    assignee: elena,
    requester: anna,
    createdAt: iso(25),
    updatedAt: iso(1, 9),
    department: 'Дизайн',
    category: 'Дизайн',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(25) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Елена Волкова', author: anna.name, created_at: iso(24) },
      { id: 't3', type: 'attachment', title: 'Добавлены файлы: финальные макеты', author: elena.name, created_at: iso(3) },
      { id: 't4', type: 'status_change', title: 'Статус изменён на «На проверке»', author: elena.name, created_at: iso(1, 8) }
    ],
    comments: [
      { id: 'c1', author: elena, text: 'Готовы две версии обложки. Посмотрите в общем диске.', created_at: iso(3) },
      { id: 'c2', author: anna, text: 'Первая версия уместнее, шрифты утверждаем. Осталось проверить слайд с графиками.', created_at: iso(2) }
    ]
  },
  {
    id: 'r4',
    number: 'REQ-1004',
    title: 'Настроить интеграцию с CRM',
    description: 'Синхронизация заявок и статусов клиентов между внутренней CRM и Observable.',
    status: 'in_progress',
    priority: 'high',
    assignee: maria,
    requester: dmitry,
    createdAt: iso(18),
    updatedAt: iso(3, 16),
    deadline: th(6),
    department: 'Разработка',
    category: 'Интеграция',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: dmitry.name, created_at: iso(18) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Мария Козлова', author: anna.name, created_at: iso(17) },
      { id: 't3', type: 'status_change', title: 'Статус изменён на «В работе»', author: maria.name, created_at: iso(14) }
    ],
    comments: [
      { id: 'c1', author: maria, text: 'API готов. Жду доступ к CRM от владельца аккаунта.', created_at: iso(10) }
    ]
  },
  {
    id: 'r5',
    number: 'REQ-1005',
    title: 'Составить план маркетинговой кампании Q1',
    description: 'Подготовить черновик кампании на первый квартал с целями, бюджетом и каналами.',
    status: 'closed',
    priority: 'low',
    assignee: elena,
    requester: anna,
    createdAt: iso(60),
    updatedAt: iso(20),
    department: 'Маркетинг',
    category: 'Планирование',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(60) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Елена Волкова', author: anna.name, created_at: iso(59) },
      { id: 't3', type: 'status_change', title: 'Статус изменён на «Закрыта»', author: anna.name, created_at: iso(20) }
    ],
    comments: [
      { id: 'c1', author: elena, text: 'План согласован и разослан по команде.', created_at: iso(21) }
    ]
  },
  {
    id: 'r6',
    number: 'REQ-1006',
    title: 'Заменить сервер по сертификатам',
    description: 'Сервер истёк по обновлениям, нужно продлить сертификаты и обновить системные пакеты.',
    status: 'closed',
    priority: 'urgent',
    assignee: sergey,
    requester: dmitry,
    createdAt: iso(90),
    updatedAt: iso(45),
    department: 'Техподдержка',
    category: 'Инфраструктура',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: dmitry.name, created_at: iso(90) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Сергей Морозов', author: dmitry.name, created_at: iso(89) },
      { id: 't3', type: 'status_change', title: 'Статус изменён на «Закрыта»', author: sergey.name, created_at: iso(45) }
    ],
    comments: []
  },
  {
    id: 'r7',
    number: 'REQ-1007',
    title: 'Документ: договор поставки с новым контрагентом',
    description: 'Необходимо подготовить и проверить договор поставки оборудования с компанией «ТехноПарт».',
    status: 'review',
    priority: 'medium',
    assignee: maria,
    requester: elena,
    createdAt: iso(7),
    updatedAt: iso(0, 9),
    deadline: th(2),
    department: 'Юридический отдел',
    category: 'Документ',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: elena.name, created_at: iso(7) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Мария Козлова', author: elena.name, created_at: iso(6) },
      { id: 't3', type: 'status_change', title: 'Статус изменён на «На проверке»', author: maria.name, created_at: iso(0, 8) }
    ],
    comments: [
      { id: 'c1', author: maria, text: 'Реквизиты контрагента проверены по ИНН.', created_at: iso(5) }
    ]
  },
  {
    id: 'r8',
    number: 'REQ-1008',
    title: 'Подготовить месячный финансовый отчёт',
    description: 'Сформировать отчёт по движению денежных средств за последний месяц для руководства.',
    status: 'in_progress',
    priority: 'medium',
    assignee: sergey,
    requester: anna,
    createdAt: iso(4),
    updatedAt: iso(1, 13),
    department: 'Финансы',
    category: 'Отчёт',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(4) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Сергей Морозов', author: anna.name, created_at: iso(3) }
    ],
    comments: [
      { id: 'c1', author: sergey, text: 'Собираю данные по банкам, к концу недели готово.', created_at: iso(2, 12) }
    ]
  },
  {
    id: 'r9',
    number: 'REQ-1009',
    title: 'Улучшить производительность страницы списка',
    description: 'Список заявок грузится медленно из-за большого объёма данных. Нужна виртуализация и пагинация.',
    status: 'open',
    priority: 'low',
    assignee: dmitry,
    requester: anna,
    createdAt: iso(2),
    updatedAt: iso(2, 10),
    department: 'Разработка',
    category: 'Улучшение',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(2) }
    ],
    comments: []
  },
  {
    id: 'r10',
    number: 'REQ-1010',
    title: 'Организовать онбординг нового сотрудника',
    description: 'Настройка рабочего места, доступы и вводная встреча для нового дизайнера.',
    status: 'open',
    priority: 'high',
    assignee: maria,
    requester: elena,
    createdAt: iso(0, 8),
    updatedAt: iso(0, 8),
    deadline: th(7),
    department: 'HR',
    category: 'Онбординг',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: elena.name, created_at: iso(0, 8) }
    ],
    comments: [
      { id: 'c1', author: maria, text: 'Встречу назначили на четверг, рабочие места готовы.', created_at: iso(0, 9) }
    ]
  },
  {
    id: 'r11',
    number: 'REQ-1011',
    title: 'Обновить политику конфиденциальности',
    description: 'Привести политику в соответствие с актуальными требованиями, согласовать с юристами.',
    status: 'review',
    priority: 'low',
    assignee: anna,
    requester: sergey,
    createdAt: iso(9),
    updatedAt: iso(1, 14),
    department: 'Юридический отдел',
    category: 'Документ',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: sergey.name, created_at: iso(9) },
      { id: 't2', type: 'status_change', title: 'Статус изменён на «На проверке»', author: anna.name, created_at: iso(1, 13) }
    ],
    comments: [
      { id: 'c1', author: anna, text: 'Прислали комментарии юриста, вношу правки.', created_at: iso(2, 12) }
    ]
  },
  {
    id: 'r12',
    number: 'REQ-1012',
    title: 'Баннер для конференции',
    description: 'Разработать баннер 1200x600 для корпоративной страницы конференции.',
    status: 'closed',
    priority: 'medium',
    assignee: elena,
    requester: anna,
    createdAt: iso(30),
    updatedAt: iso(10),
    department: 'Дизайн',
    category: 'Дизайн',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: anna.name, created_at: iso(30) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Елена Волкова', author: anna.name, created_at: iso(29) },
      { id: 't3', type: 'status_change', title: 'Статус изменён на «Закрыта»', author: elena.name, created_at: iso(10) }
    ],
    comments: []
  },
  {
    id: 'r13',
    number: 'REQ-1013',
    title: 'Доступ к базе 1С для бухгалтерии',
    description: 'Новому бухгалтеру требуется доступ к базе 1С и права на просмотр карточек счетов.',
    status: 'in_progress',
    priority: 'urgent',
    assignee: dmitry,
    requester: maria,
    createdAt: iso(1, 9),
    updatedAt: iso(0, 10),
    deadline: th(1),
    department: 'Техподдержка',
    category: 'Доступы',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: maria.name, created_at: iso(1, 9) },
      { id: 't2', type: 'assigned', title: 'Назначен исполнитель', description: 'Дмитрий Соколов', author: maria.name, created_at: iso(1, 10) }
    ],
    comments: [
      { id: 'c1', author: dmitry, text: 'Заявка в обработке, согласуем с руководителем.', created_at: iso(0, 11) }
    ]
  },
  {
    id: 'r14',
    number: 'REQ-1014',
    title: 'Рефакторинг модуля авторизации',
    description: 'Разбить монолитный модуль на мелкие сервисы и покрыть тестами.',
    status: 'open',
    priority: 'medium',
    assignee: ivan,
    requester: sergey,
    createdAt: iso(6),
    updatedAt: iso(6),
    department: 'Разработка',
    category: 'Рефакторинг',
    timeline: [
      { id: 't1', type: 'created', title: 'Заявка создана', author: sergey.name, created_at: iso(6) }
    ],
    comments: []
  }
]

export function now(): string {
  return new Date().toISOString()
}
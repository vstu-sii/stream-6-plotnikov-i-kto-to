import type { AactConfig } from "aact";

const config: AactConfig = {
  source: {
    type: "plantuml",
    path: "./docs/architecture/c4-container.puml",
  },
  rules: {
    acyclic: true,
    cohesion: true,
    commonReuse: true,

    // Уровень C4 Container показывает обращение API к среде исполнения.
    // Адаптер этой связи находится внутри API.
    acl: false,
    // Шлюз принимает входящий трафик. Вызов среды исполнения идёт через системный API.
    apiGateway: false,
    // Доступ к БД встроен в сервисы, которые используют эти данные.
    crud: false,
    // API метрик и сборщик работают с общей БД метрик.
    dbPerService: false,
    // Оценки стабильности контейнеров в диаграмме пока нет.
    stableDependencies: false,
  },
};

export default config;

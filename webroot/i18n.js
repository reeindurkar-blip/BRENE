const TRANSLATIONS = {
	en: {
		// Tabs
		tab_status: 'Status',
		tab_android: 'Android',
		tab_hiding: 'Hiding',
		tab_spoofing: 'Spoofing',
		tab_ksu: 'KSU',
		tab_rom: 'ROM',
		tab_advanced: 'Advanced',
		tab_info: 'Info',

		// Status
		sec_general: 'General',
		device_model: 'Device Model',
		android_version: 'Android Version',
		kernel_version: 'Kernel Version',
		custom_rom: 'Custom ROM',
		susfs_variant: 'SuSFS Variant',
		sus_status: '..5.u.S Status',
		sus_desc: "SuSFS redirects the sus path to a supposed not-existing path named '..5.u.S', and this is the only way to settle the cross check of returned errno from various syscalls, but one disadvantage is that if the path itself can be written/created by the app (MANAGE_EXTERNAL_STORAGE granted), then it is futile to hide it",
		sec_recommendations: 'Recommendations',
		rec_global_umount: '- Global Umount modules enabled',
		rec_file_manager: '- Use a file manager with root access or not umounted',
		sec_recommended: 'Recommended Modules',
		sec_incompatible: 'Incompatible Modules',
		status_installed: 'Status: Installed',
		status_not_installed: 'Status: Not installed',
		status_incompatible: 'Status: Installed ❌',

		// Shared words
		word_or: 'or',
		word_example: 'Example:',

		// Android
		sec_android: 'Android Settings',
		dev_options: 'Developer Options',
		dev_options_sub: 'Enable or disable developer options',
		usb_debug: 'USB Debugging',
		usb_debug_sub: 'Enable or disable USB debugging',
		wifi_debug: 'Wireless Debugging',
		wifi_debug_sub: 'Enable or disable wireless debugging',
		saturation: 'Max Saturation',
		saturation_sub: 'Enable or disable max saturation',

		// Hiding
		sec_path_hiding: 'Paths Hiding',
		path_note: 'Important Notes:',
		path_note_sub: 'Only effective for umounted process with uid ≥ 10.000',
		path_standard: 'Standard Paths:',
		example_detections: 'Example of detections:',
		path_nonstandard_sdcard: 'Non-standard /sdcard Paths',
		path_nonstandard_android: 'Non-standard /sdcard/Android Paths',
		path_data_local_tmp: '/data/local/tmp Paths',
		path_sdcard_android_dmo: '/sdcard/Android/[data | media | obb] Paths',
		sec_mounts_hiding: 'Mounts Hiding',
		hide_sus_mnts: 'Hide Suspicious Mounts For Non-su Processes',
		hide_sus_mnts_sub: 'Prevent zygote from caching the sus mounts in memory, and to keep them hidden from /proc/self/[mounts|mountinfo|mountstat] for non-su processes',
		umount_sus: 'Umount Suspicious Mounts',
		sec_additional_hiding: 'Additional Hiding',
		hide_sus_ptys: 'Hide Suspicious PTYs',
		hide_injections: 'Hide Suspicious Injections',
		selinux: 'SELinux Enforcing',
		selinux_sub: 'Always use the SELinux enforcing mode',
		sec_manual_mode: 'Manual Mode',
		sus_map_note: 'Added real file path which gets mmapped will be hidden from /proc/self/[maps|smaps|smaps_rollup|map_files|mem|pagemap]',
		sus_map_note3: '- It does NOT support hiding for anon memory.',
		sus_map_note4: '- It does NOT hide any inline hooks or plt hooks cause by the injected library itself',
		sus_map_note5: '- It may not be able to evade detections by apps that implement a good injection detection',
		sus_mount_sub: 'Adding sus mounts to umount list via built-in KernelSU kernel umount',
		sus_path_sub: 'Added path and all its sub-paths will be hidden for umounted app process from several syscalls',
		sus_path_sub2: 'Please be reminded that if the target path has upper mounts then make sure the proper layer is added, otherwise it may not be effective for the target process',
		sus_path_sub3: "For paths that are read-only all the time, add them via 'add_sus_path'",
		sus_loop_sub: 'The only difference to add_sus_path is that the added sus_path via this cli will be flagged as SUS_PATH again for the app process when it is being spawned by zygote and marked umounted',
		sus_loop_sub2: 'Also it does not check if the path is existed or not, instead it checks for empty string only, so be careful what to add',
		sus_loop_sub3: "For paths that are frequently modified, we can add them via 'add_sus_path_loop'",
		btn_apply: 'APPLY',
		btn_reset: 'RESET',

		// Spoofing
		sec_spoofing: 'Spoofing Features',
		props_spoof: 'Spoof Android System Properties',
		props_spoof_sub: 'Spoof some android system properties',
		props_spoof_repeat: 'Spoof Android System Properties Every Minute',
		cmdline_spoof: '/proc/cmdline or /proc/bootconfig Spoofing',
		cmdline_spoof_sub: 'Spoof the output of /proc/cmdline (non-gki) or /proc/bootconfig (gki) from a text file',
		cmdline_spoof_sub2: "No root process detects it for now, and this spoofing won't help much actually",
		avc_log: 'AVC Log Spoofing',
		avc_log_sub: "Spoof the sus tcontext 'su' with 'u:r:priv_app:s0:c512,c768' shown in avc log in kernel",
		avc_log_sub2: 'Enabling this may sometimes make developers hard to identify the cause when they are debugging with some permission or selinux issues, so users are advised to disable this when doing so',
		uname_spoof: 'Spoof Uname',
		uname_spoof_sub: 'Spoof uname for all processes',
		uname_spoof_sub2: "Only 'release' and 'version' are spoofed as others are no longer needed",
		custom_uname: 'Custom Spoof Uname',
		custom_uname_sub: "Spoof uname for all processes, set string to 'default' to imply the function to use original string",
		sec_vbhash: 'Android Verified Boot Hash Spoofing',

		// ROM
		sec_rom: 'Custom ROM',
		hide_custom_rom_paths: 'Hide Custom ROM Paths',
		hide_rom_note: 'Disable umount for your app if it does not work',
		hide_rom_example: 'Example: Web Browsers',
		hide_addon_d: 'Hide /system/addon.d Path',
		hide_lineage_strings: 'Hide LineageOS Strings',
		spoof_libstagefright: 'Spoof /system/lib64/libstagefright.so',
		spoof_libstagefright_sub: 'Custom ROMs use a custom libstagefright.so',
		rom_props: 'Remove Custom ROM Properties',
		rom_props_sub: 'Some Custom ROM properties',
		pif_props: 'Remove Play Integrity Fix Properties',
		pif_props_sub: 'Some Play Integrity Fix properties',
		hide_framework_res: 'Hide framework-res.apk',
		hide_framework_res_sub: 'It uses SUS MAP to hide it',
		chip_exp: 'EXPERIMENTAL',

		// Advanced
		sec_advanced: 'Advanced',
		brene_logs: 'BRENE Logs',
		brene_logs_sub: 'Enable or disable BRENE Logs',
		susfs_logs: 'SuSFS Logs',
		susfs_logs_sub: 'Enable or disable SuSFS log in kernel',

		// KSU
		sec_ksu: 'KernelSU Features',
		su_compat: 'SU Compat',
		su_compat_sub: "SU Compatibility Mode - allows authorized apps to gain root via traditional 'su' command",
		kernel_umount: 'Kernel Umount',
		kernel_umount_sub: 'Kernel Umount - controls whether kernel automatically unmounts modules when not needed',
		kernel_umount_warn: 'WARNING:',
		kernel_umount_warn3: '- Umount Suspicious Mounts need this option enabled to work',
		selinux_hide: 'Hide SELinux modification',
		selinux_hide_sub: 'SELinux Hide - sanitize /sys/fs/selinux access results for app UIDs',
		sec_module_ctrl: 'Module Control',
		btn_disable_modules: 'Disable Modules',
		btn_enable_modules: 'Enable Modules',

		// Info
		info_language_label: 'Language',
		info_language_title: 'Interface Language',
		info_language_sub: 'Select display language',
		info_kernel_features: 'Enabled Features In Kernel',
		info_logs: 'BRENE Logs',

		// Runtime messages
		msg_failed_load: 'Failed to load',
		msg_failed_features: 'Failed to load enabled features',
		msg_failed_logs: 'Failed to load logs',
		msg_failed_config: 'Failed to load config',
		msg_failed_update: 'Failed to update config',
		msg_no_reboot: 'No need to reboot',
		msg_success: 'Success',
		msg_sus_normal: 'Normal',
		msg_sus_abnormal: 'Abnormal',
		msg_yes: 'Yes',
		msg_no: 'No',
		label_default: 'Default:',
		label_spoofed: 'Spoofed:',
	},

	ru: {
		// Tabs
		tab_status: 'Статус',
		tab_android: 'Android',
		tab_hiding: 'Скрытие',
		tab_spoofing: 'Спуфинг',
		tab_ksu: 'KSU',
		tab_rom: 'ROM',
		tab_advanced: 'Дополнительно',
		tab_info: 'Инфо',

		// Status
		sec_general: 'Общее',
		device_model: 'Модель устройства',
		android_version: 'Версия Android',
		kernel_version: 'Версия ядра',
		custom_rom: 'Custom ROM',
		susfs_variant: 'Вариант SuSFS',
		sus_status: 'Статус ..5.u.S',
		sus_desc: "SuSFS перенаправляет sus-путь на предположительно несуществующий путь '..5.u.S'. Это единственный способ урегулировать перекрёстную проверку возвращаемого errno из различных системных вызовов. Недостаток: если приложение может записать/создать этот путь (при наличии MANAGE_EXTERNAL_STORAGE), скрытие становится бесполезным",
		sec_recommendations: 'Рекомендации',
		rec_global_umount: '— Включён глобальный umount для модулей',
		rec_file_manager: '— Используйте файловый менеджер с root-доступом или без umount',
		sec_recommended: 'Рекомендуемые модули',
		sec_incompatible: 'Несовместимые модули',
		status_installed: 'Статус: Установлен',
		status_not_installed: 'Статус: Не установлен',
		status_incompatible: 'Статус: Установлен ❌',

		// Shared words
		word_or: 'или',
		word_example: 'Пример:',

		// Android
		sec_android: 'Настройки Android',
		dev_options: 'Параметры разработчика',
		dev_options_sub: 'Включить или отключить параметры разработчика',
		usb_debug: 'Отладка по USB',
		usb_debug_sub: 'Включить или отключить отладку по USB',
		wifi_debug: 'Беспроводная отладка',
		wifi_debug_sub: 'Включить или отключить беспроводную отладку (ADB по Wi-Fi)',
		saturation: 'Максимальная насыщенность',
		saturation_sub: 'Включить или отключить максимальную насыщенность',

		// Hiding
		sec_path_hiding: 'Скрытие путей',
		path_note: 'Важные замечания:',
		path_note_sub: 'Работает только для процессов без root с uid ≥ 10.000',
		path_standard: 'Стандартные папки (не скрываются):',
		example_detections: 'Примеры того, что будет скрыто:',
		path_nonstandard_sdcard: 'Нестандартные пути в /sdcard',
		path_nonstandard_android: 'Нестандартные пути в /sdcard/Android',
		path_data_local_tmp: 'Пути в /data/local/tmp',
		path_sdcard_android_dmo: 'Пути в /sdcard/Android/[data | media | obb]',
		sec_mounts_hiding: 'Скрытие монтирований',
		hide_sus_mnts: 'Скрыть подозрительные монтирования от не-root процессов',
		hide_sus_mnts_sub: 'Запрещает zygote кешировать sus-монтирования в памяти и скрывает их из /proc/self/[mounts|mountinfo|mountstat] для процессов без root',
		umount_sus: 'Размонтировать подозрительные монтирования',
		sec_additional_hiding: 'Дополнительное скрытие',
		hide_sus_ptys: 'Скрыть подозрительные PTY',
		hide_injections: 'Скрыть подозрительные инъекции',
		selinux: 'SELinux Enforcing',
		selinux_sub: 'Всегда использовать режим SELinux enforcing',
		sec_manual_mode: 'Ручной режим',
		sus_map_note: 'Указанные пути к файлам, которые попадают в mmap, будут скрыты из /proc/self/[maps|smaps|smaps_rollup|map_files|mem|pagemap]',
		sus_map_note3: '— НЕ поддерживает скрытие анонимной памяти (anon memory).',
		sus_map_note4: '— НЕ скрывает inline-хуки и PLT-хуки, созданные самой внедрённой библиотекой',
		sus_map_note5: '— Может не помочь против приложений с продвинутым обнаружением инъекций',
		sus_mount_sub: 'Добавляет подозрительные монтирования в список umount через встроенный kernel umount KernelSU',
		sus_path_sub: 'Указанный путь и все его подпути будут скрыты для размонтированных процессов приложений на уровне системных вызовов',
		sus_path_sub2: 'Если целевой путь имеет вышележащие монтирования (upper mounts), убедитесь, что добавлен правильный слой — иначе скрытие может не сработать для целевого процесса',
		sus_path_sub3: "Для путей, которые всегда доступны только для чтения, используйте 'add_sus_path'",
		sus_loop_sub: 'Отличие от add_sus_path: путь, добавленный этим методом, повторно помечается как SUS_PATH каждый раз, когда процесс приложения порождается zygote и отмечается как размонтированный',
		sus_loop_sub2: 'Путь не проверяется на существование — только на пустую строку, поэтому добавляйте осторожно',
		sus_loop_sub3: "Для путей, которые часто изменяются, используйте 'add_sus_path_loop'",
		btn_apply: 'ПРИМЕНИТЬ',
		btn_reset: 'СБРОСИТЬ',

		// Spoofing
		sec_spoofing: 'Функции спуфинга',
		props_spoof: 'Подменить системные свойства Android',
		props_spoof_sub: 'Подменяет некоторые системные свойства Android',
		props_spoof_repeat: 'Подменять системные свойства Android каждую минуту',
		cmdline_spoof: 'Спуфинг /proc/cmdline или /proc/bootconfig',
		cmdline_spoof_sub: 'Подменяет вывод /proc/cmdline (не-GKI) или /proc/bootconfig (GKI) содержимым из текстового файла',
		cmdline_spoof_sub2: 'На данный момент ни один root-детектор не проверяет это — практической пользы мало',
		avc_log: 'Спуфинг AVC-лога',
		avc_log_sub: "Подменяет контекст 'su' в AVC-логе ядра на 'u:r:priv_app:s0:c512,c768'",
		avc_log_sub2: 'Включение этой опции может затруднить разработчикам диагностику проблем с правами доступа или SELinux — отключайте её при отладке таких проблем',
		uname_spoof: 'Подменить uname',
		uname_spoof_sub: 'Подменяет uname для всех процессов',
		uname_spoof_sub2: "Подменяются только 'release' и 'version' — остальные поля уже не нужны",
		custom_uname: 'Пользовательская подмена uname',
		custom_uname_sub: "Подменяет uname для всех процессов. Укажите 'default', чтобы использовать оригинальное значение",
		sec_vbhash: 'Спуфинг хеша Verified Boot',

		// ROM
		sec_rom: 'Custom ROM',
		hide_custom_rom_paths: 'Скрыть пути Custom ROM',
		hide_rom_note: 'Отключите umount для приложения, если это не работает',
		hide_rom_example: 'Например: браузеры',
		hide_addon_d: 'Скрыть путь /system/addon.d',
		hide_lineage_strings: 'Скрыть строки LineageOS',
		spoof_libstagefright: 'Подменить /system/lib64/libstagefright.so',
		spoof_libstagefright_sub: 'В кастомных прошивках используется изменённый libstagefright.so',
		rom_props: 'Удалить свойства Custom ROM',
		rom_props_sub: 'Некоторые свойства кастомных прошивок',
		pif_props: 'Удалить свойства Play Integrity Fix',
		pif_props_sub: 'Некоторые свойства, добавляемые модулем Play Integrity Fix',
		hide_framework_res: 'Скрыть framework-res.apk',
		hide_framework_res_sub: 'Для скрытия используется SUS MAP',
		chip_exp: 'ЭКСПЕРИМЕНТАЛЬНО',

		// Advanced
		sec_advanced: 'Дополнительно',
		brene_logs: 'Логи BRENE',
		brene_logs_sub: 'Включить или отключить логирование BRENE',
		susfs_logs: 'Логи SuSFS',
		susfs_logs_sub: 'Включить или отключить логирование SuSFS в ядре',

		// KSU
		sec_ksu: 'Функции KernelSU',
		su_compat: 'SU Compat',
		su_compat_sub: "Режим совместимости SU — позволяет авторизованным приложениям получать root через классическую команду 'su'",
		kernel_umount: 'Kernel Umount',
		kernel_umount_sub: 'Kernel Umount — управляет тем, размонтирует ли ядро модули автоматически, когда они не нужны',
		kernel_umount_warn: 'ВНИМАНИЕ:',
		kernel_umount_warn3: '— «Размонтировать подозрительные монтирования» требует эту опцию для работы',
		selinux_hide: 'Скрыть изменения SELinux',
		selinux_hide_sub: 'SELinux Hide — очищает результаты доступа к /sys/fs/selinux для UID приложений',
		sec_module_ctrl: 'Управление модулями',
		btn_disable_modules: 'Отключить все модули',
		btn_enable_modules: 'Включить все модули',

		// Info
		info_language_label: 'Язык',
		info_language_title: 'Язык интерфейса',
		info_language_sub: 'Выберите язык отображения',
		info_kernel_features: 'Включённые функции в ядре',
		info_logs: 'Логи BRENE',

		// Runtime messages
		msg_failed_load: 'Не удалось загрузить',
		msg_failed_features: 'Не удалось загрузить включённые функции',
		msg_failed_logs: 'Не удалось загрузить логи',
		msg_failed_config: 'Не удалось загрузить конфиг',
		msg_failed_update: 'Не удалось обновить конфиг',
		msg_no_reboot: 'Перезагрузка не требуется',
		msg_success: 'Успешно',
		msg_sus_normal: 'Нормально',
		msg_sus_abnormal: 'Аномалия',
		msg_yes: 'Да',
		msg_no: 'Нет',
		label_default: 'По умолчанию:',
		label_spoofed: 'Подменено:',
	},

	uk: {
		// Tabs
		tab_status: 'Статус',
		tab_android: 'Android',
		tab_hiding: 'Приховування',
		tab_spoofing: 'Спуфінг',
		tab_ksu: 'KSU',
		tab_rom: 'ROM',
		tab_advanced: 'Додатково',
		tab_info: 'Інфо',

		// Status
		sec_general: 'Загальне',
		device_model: 'Модель пристрою',
		android_version: 'Версія Android',
		kernel_version: 'Версія ядра',
		custom_rom: 'Custom ROM',
		susfs_variant: 'Варіант SuSFS',
		sus_status: 'Статус ..5.u.S',
		sus_desc: "SuSFS перенаправляє sus-шлях на нібито неіснуючий шлях '..5.u.S'. Це єдиний спосіб врегулювати перехресну перевірку errno, що повертається різними системними викликами. Недолік: якщо застосунок може записати/створити цей шлях (за наявності MANAGE_EXTERNAL_STORAGE), приховування стає марним",
		sec_recommendations: 'Рекомендації',
		rec_global_umount: '— Увімкнено глобальний umount для модулів',
		rec_file_manager: '— Використовуйте файловий менеджер з root-доступом або без umount',
		sec_recommended: 'Рекомендовані модулі',
		sec_incompatible: 'Несумісні модулі',
		status_installed: 'Статус: Встановлено',
		status_not_installed: 'Статус: Не встановлено',
		status_incompatible: 'Статус: Встановлено ❌',

		// Shared words
		word_or: 'або',
		word_example: 'Приклад:',

		// Android
		sec_android: 'Налаштування Android',
		dev_options: 'Параметри розробника',
		dev_options_sub: 'Увімкнути або вимкнути параметри розробника',
		usb_debug: 'Налагодження за USB',
		usb_debug_sub: 'Увімкнути або вимкнути налагодження за USB',
		wifi_debug: 'Бездротове налагодження',
		wifi_debug_sub: 'Увімкнути або вимкнути бездротове налагодження (ADB через Wi-Fi)',
		saturation: 'Максимальна насиченість',
		saturation_sub: 'Увімкнути або вимкнути максимальну насиченість',

		// Hiding
		sec_path_hiding: 'Приховування шляхів',
		path_note: 'Важливі примітки:',
		path_note_sub: 'Працює лише для процесів без root з uid ≥ 10.000',
		path_standard: 'Стандартні папки (не приховуються):',
		example_detections: 'Приклади того, що буде приховано:',
		path_nonstandard_sdcard: 'Нестандартні шляхи в /sdcard',
		path_nonstandard_android: 'Нестандартні шляхи в /sdcard/Android',
		path_data_local_tmp: 'Шляхи в /data/local/tmp',
		path_sdcard_android_dmo: 'Шляхи в /sdcard/Android/[data | media | obb]',
		sec_mounts_hiding: 'Приховування монтувань',
		hide_sus_mnts: 'Приховати підозрілі монтування від не-root процесів',
		hide_sus_mnts_sub: "Забороняє zygote кешувати sus-монтування в пам'яті та приховує їх з /proc/self/[mounts|mountinfo|mountstat] для процесів без root",
		umount_sus: 'Розмонтувати підозрілі монтування',
		sec_additional_hiding: 'Додаткове приховування',
		hide_sus_ptys: 'Приховати підозрілі PTY',
		hide_injections: "Приховати підозрілі ін'єкції",
		selinux: 'SELinux Enforcing',
		selinux_sub: 'Завжди використовувати режим SELinux enforcing',
		sec_manual_mode: 'Ручний режим',
		sus_map_note: 'Вказані шляхи до файлів, які потрапляють у mmap, будуть приховані з /proc/self/[maps|smaps|smaps_rollup|map_files|mem|pagemap]',
		sus_map_note3: "— НЕ підтримує приховування анонімної пам'яті (anon memory).",
		sus_map_note4: '— НЕ приховує inline-хуки та PLT-хуки, створені самою впровадженою бібліотекою',
		sus_map_note5: "— Може не допомогти проти застосунків з розширеним виявленням ін'єкцій",
		sus_mount_sub: 'Додає підозрілі монтування до списку umount через вбудований kernel umount KernelSU',
		sus_path_sub: 'Вказаний шлях та всі його підшляхи будуть приховані для розмонтованих процесів застосунків на рівні системних викликів',
		sus_path_sub2: 'Якщо цільовий шлях має верхні монтування (upper mounts), переконайтесь, що додано правильний шар — інакше приховування може не спрацювати для цільового процесу',
		sus_path_sub3: "Для шляхів, які завжди доступні лише для читання, використовуйте 'add_sus_path'",
		sus_loop_sub: 'Відмінність від add_sus_path: шлях, доданий цим методом, повторно позначається як SUS_PATH щоразу, коли процес застосунку породжується zygote і позначається як розмонтований',
		sus_loop_sub2: 'Шлях не перевіряється на існування — лише на порожній рядок, тому додавайте обережно',
		sus_loop_sub3: "Для шляхів, які часто змінюються, використовуйте 'add_sus_path_loop'",
		btn_apply: 'ЗАСТОСУВАТИ',
		btn_reset: 'СКИНУТИ',

		// Spoofing
		sec_spoofing: 'Функції спуфінгу',
		props_spoof: 'Підмінити системні властивості Android',
		props_spoof_sub: 'Підміняє деякі системні властивості Android',
		props_spoof_repeat: 'Підміняти системні властивості Android щохвилини',
		cmdline_spoof: 'Спуфінг /proc/cmdline або /proc/bootconfig',
		cmdline_spoof_sub: 'Підміняє вивід /proc/cmdline (не-GKI) або /proc/bootconfig (GKI) вмістом з текстового файлу',
		cmdline_spoof_sub2: 'Наразі жоден root-детектор це не перевіряє — практичної користі мало',
		avc_log: 'Спуфінг AVC-логу',
		avc_log_sub: "Підміняє контекст 'su' в AVC-лозі ядра на 'u:r:priv_app:s0:c512,c768'",
		avc_log_sub2: 'Увімкнення цієї опції може ускладнити розробникам діагностику проблем з правами доступу або SELinux — вимикайте її при налагодженні таких проблем',
		uname_spoof: 'Підмінити uname',
		uname_spoof_sub: 'Підміняє uname для всіх процесів',
		uname_spoof_sub2: "Підміняються лише 'release' та 'version' — інші поля вже не потрібні",
		custom_uname: 'Користувацька підміна uname',
		custom_uname_sub: "Підміняє uname для всіх процесів. Вкажіть 'default', щоб використовувати оригінальне значення",
		sec_vbhash: 'Спуфінг хешу Verified Boot',

		// ROM
		sec_rom: 'Custom ROM',
		hide_custom_rom_paths: 'Приховати шляхи Custom ROM',
		hide_rom_note: 'Вимкніть umount для застосунку, якщо це не працює',
		hide_rom_example: 'Наприклад: браузери',
		hide_addon_d: 'Приховати шлях /system/addon.d',
		hide_lineage_strings: 'Приховати рядки LineageOS',
		spoof_libstagefright: 'Підмінити /system/lib64/libstagefright.so',
		spoof_libstagefright_sub: 'У кастомних прошивках використовується змінений libstagefright.so',
		rom_props: 'Видалити властивості Custom ROM',
		rom_props_sub: 'Деякі властивості кастомних прошивок',
		pif_props: 'Видалити властивості Play Integrity Fix',
		pif_props_sub: 'Деякі властивості, що додаються модулем Play Integrity Fix',
		hide_framework_res: 'Приховати framework-res.apk',
		hide_framework_res_sub: 'Для приховування використовується SUS MAP',
		chip_exp: 'ЕКСПЕРИМЕНТАЛЬНО',

		// Advanced
		sec_advanced: 'Додатково',
		brene_logs: 'Логи BRENE',
		brene_logs_sub: 'Увімкнути або вимкнути логування BRENE',
		susfs_logs: 'Логи SuSFS',
		susfs_logs_sub: 'Увімкнути або вимкнути логування SuSFS в ядрі',

		// KSU
		sec_ksu: 'Функції KernelSU',
		su_compat: 'SU Compat',
		su_compat_sub: "Режим сумісності SU — дозволяє авторизованим застосункам отримувати root через класичну команду 'su'",
		kernel_umount: 'Kernel Umount',
		kernel_umount_sub: 'Kernel Umount — керує тим, чи розмонтовує ядро модулі автоматично, коли вони не потрібні',
		kernel_umount_warn: 'УВАГА:',
		kernel_umount_warn3: '— «Розмонтувати підозрілі монтування» потребує цю опцію для роботи',
		selinux_hide: 'Приховати зміни SELinux',
		selinux_hide_sub: 'SELinux Hide — очищає результати доступу до /sys/fs/selinux для UID застосунків',
		sec_module_ctrl: 'Керування модулями',
		btn_disable_modules: 'Вимкнути всі модулі',
		btn_enable_modules: 'Увімкнути всі модулі',

		// Info
		info_language_label: 'Мова',
		info_language_title: 'Мова інтерфейсу',
		info_language_sub: 'Виберіть мову відображення',
		info_kernel_features: 'Увімкнені функції в ядрі',
		info_logs: 'Логи BRENE',

		// Runtime messages
		msg_failed_load: 'Не вдалося завантажити',
		msg_failed_features: 'Не вдалося завантажити увімкнені функції',
		msg_failed_logs: 'Не вдалося завантажити логи',
		msg_failed_config: 'Не вдалося завантажити конфіг',
		msg_failed_update: 'Не вдалося оновити конфіг',
		msg_no_reboot: 'Перезавантаження не потрібне',
		msg_success: 'Успішно',
		msg_sus_normal: 'Нормально',
		msg_sus_abnormal: 'Аномалія',
		msg_yes: 'Так',
		msg_no: 'Ні',
		label_default: 'За замовчуванням:',
		label_spoofed: 'Підмінено:',
	},

	'pt-BR': {
		// Tabs
		tab_status: 'Status',
		tab_android: 'Android',
		tab_hiding: 'Ocultação',
		tab_spoofing: 'Spoofing',
		tab_ksu: 'KSU',
		tab_rom: 'ROM',
		tab_advanced: 'Avançado',
		tab_info: 'Info',

		// Status
		sec_general: 'Geral',
		device_model: 'Modelo do Aparelho',
		android_version: 'Versão do Android',
		kernel_version: 'Versão do Kernel',
		custom_rom: 'ROM Personalizada',
		susfs_variant: 'Variante do SuSFS',
		sus_status: 'Status do ..5.u.S',
		sus_desc: "O SuSFS redireciona o caminho suspeito para um caminho supostamente inexistente chamado '..5.u.S', e essa é a única forma de resolver a verificação cruzada do errno retornado por várias syscalls. A desvantagem é que, se o próprio caminho puder ser escrito/criado pelo app (com MANAGE_EXTERNAL_STORAGE concedido), ocultá-lo se torna inútil",
		sec_recommendations: 'Recomendações',
		rec_global_umount: '- Módulos com Umount Global ativado',
		rec_file_manager: '- Use um gerenciador de arquivos com acesso root ou sem umount',
		sec_recommended: 'Módulos Recomendados',
		sec_incompatible: 'Módulos Incompatíveis',
		status_installed: 'Status: Instalado',
		status_not_installed: 'Status: Não instalado',
		status_incompatible: 'Status: Instalado ❌',

		// Shared words
		word_or: 'ou',
		word_example: 'Exemplo:',

		// Android
		sec_android: 'Configurações do Android',
		dev_options: 'Opções do Desenvolvedor',
		dev_options_sub: 'Ativar ou desativar as opções do desenvolvedor',
		usb_debug: 'Depuração USB',
		usb_debug_sub: 'Ativar ou desativar a depuração USB',
		wifi_debug: 'Depuração Sem Fio',
		wifi_debug_sub: 'Ativar ou desativar a depuração sem fio',
		saturation: 'Saturação Máxima',
		saturation_sub: 'Ativar ou desativar a saturação máxima',

		// Hiding
		sec_path_hiding: 'Ocultação de Caminhos',
		path_note: 'Observações Importantes:',
		path_note_sub: 'Só funciona para processos com umount e uid ≥ 10.000',
		path_standard: 'Caminhos Padrão:',
		example_detections: 'Exemplo de detecções:',
		path_nonstandard_sdcard: 'Caminhos fora do padrão em /sdcard',
		path_nonstandard_android: 'Caminhos fora do padrão em /sdcard/Android',
		path_data_local_tmp: 'Caminhos em /data/local/tmp',
		path_sdcard_android_dmo: 'Caminhos em /sdcard/Android/[data | media | obb]',
		sec_mounts_hiding: 'Ocultação de Montagens',
		hide_sus_mnts: 'Ocultar Montagens Suspeitas para Processos sem su',
		hide_sus_mnts_sub: 'Impede o zygote de armazenar as montagens suspeitas em cache na memória e as mantém ocultas de /proc/self/[mounts|mountinfo|mountstat] para processos sem su',
		umount_sus: 'Desmontar Montagens Suspeitas',
		sec_additional_hiding: 'Ocultações Adicionais',
		hide_sus_ptys: 'Ocultar PTYs Suspeitos',
		hide_injections: 'Ocultar Injeções Suspeitas',
		selinux: 'SELinux Enforcing',
		selinux_sub: 'Sempre usar o modo enforcing do SELinux',
		sec_manual_mode: 'Modo Manual',
		sus_map_note: 'Os caminhos de arquivos reais que sofrem mmap serão ocultados de /proc/self/[maps|smaps|smaps_rollup|map_files|mem|pagemap]',
		sus_map_note3: '- NÃO oferece ocultação para memória anônima (anon memory).',
		sus_map_note4: '- NÃO oculta nenhum inline hook ou plt hook causado pela própria biblioteca injetada',
		sus_map_note5: '- Pode não conseguir evadir detecções de apps que implementam uma boa detecção de injeção',
		sus_mount_sub: 'Adiciona montagens suspeitas à lista de umount pelo kernel umount nativo do KernelSU',
		sus_path_sub: 'O caminho adicionado e todos os seus subcaminhos serão ocultados de várias syscalls para o processo do app com umount',
		sus_path_sub2: 'Lembre-se de que, se o caminho alvo tiver montagens superiores (upper mounts), adicione a camada (layer) correta, caso contrário pode não funcionar para o processo alvo',
		sus_path_sub3: "Para caminhos que ficam somente leitura o tempo todo, adicione-os via 'add_sus_path'",
		sus_loop_sub: 'A única diferença em relação ao add_sus_path é que o sus_path adicionado por este comando será marcado novamente como SUS_PATH para o processo do app quando ele for criado pelo zygote e marcado com umount',
		sus_loop_sub2: 'Além disso, ele não verifica se o caminho existe ou não; verifica apenas se a string está vazia, então tenha cuidado com o que adiciona',
		sus_loop_sub3: "Para caminhos que são modificados com frequência, podemos adicioná-los via 'add_sus_path_loop'",
		btn_apply: 'APLICAR',
		btn_reset: 'REDEFINIR',

		// Spoofing
		sec_spoofing: 'Recursos de Spoofing',
		props_spoof: 'Falsificar Propriedades do Sistema Android',
		props_spoof_sub: 'Falsifica algumas propriedades do sistema Android',
		props_spoof_repeat: 'Falsificar as Propriedades do Sistema Android a Cada Minuto',
		cmdline_spoof: 'Spoofing de /proc/cmdline ou /proc/bootconfig',
		cmdline_spoof_sub: 'Falsifica a saída de /proc/cmdline (non-gki) ou /proc/bootconfig (gki) a partir de um arquivo de texto',
		cmdline_spoof_sub2: 'Nenhum processo root detecta isso por enquanto, e esse spoofing não ajuda muito na prática',
		avc_log: 'Spoofing do Log AVC',
		avc_log_sub: "Falsifica o tcontext suspeito 'su' por 'u:r:priv_app:s0:c512,c768' exibido no log AVC do kernel",
		avc_log_sub2: 'Ativar isto pode dificultar que desenvolvedores identifiquem a causa ao depurar problemas de permissão ou de SELinux, por isso recomenda-se desativá-lo nesses casos',
		uname_spoof: 'Falsificar o uname',
		uname_spoof_sub: 'Falsifica o uname para todos os processos',
		uname_spoof_sub2: "Apenas 'release' e 'version' são falsificados, pois os demais não são mais necessários",
		custom_uname: 'Spoof Personalizado do uname',
		custom_uname_sub: "Falsifica o uname para todos os processos; defina a string como 'default' para que a função use o valor original",
		sec_vbhash: 'Spoofing do Hash do Verified Boot do Android',

		// ROM
		sec_rom: 'ROM Personalizada',
		hide_custom_rom_paths: 'Ocultar Caminhos da ROM Personalizada',
		hide_rom_note: 'Desative o umount para o seu app se não funcionar',
		hide_rom_example: 'Exemplo: navegadores',
		hide_addon_d: 'Ocultar o Caminho /system/addon.d',
		hide_lineage_strings: 'Ocultar Strings do LineageOS',
		spoof_libstagefright: 'Falsificar /system/lib64/libstagefright.so',
		spoof_libstagefright_sub: 'ROMs personalizadas usam um libstagefright.so modificado',
		rom_props: 'Remover Propriedades de ROM Personalizada',
		rom_props_sub: 'Algumas propriedades de ROMs personalizadas',
		pif_props: 'Remover Propriedades do Play Integrity Fix',
		pif_props_sub: 'Algumas propriedades do Play Integrity Fix',
		hide_framework_res: 'Ocultar framework-res.apk',
		hide_framework_res_sub: 'Usa o SUS MAP para ocultá-lo',
		chip_exp: 'EXPERIMENTAL',

		// Advanced
		sec_advanced: 'Avançado',
		brene_logs: 'Logs do BRENE',
		brene_logs_sub: 'Ativar ou desativar os Logs do BRENE',
		susfs_logs: 'Logs do SuSFS',
		susfs_logs_sub: 'Ativar ou desativar o log do SuSFS no kernel',

		// KSU
		sec_ksu: 'Recursos do KernelSU',
		su_compat: 'Compatibilidade SU',
		su_compat_sub: "Modo de Compatibilidade SU — permite que apps autorizados obtenham root pelo comando tradicional 'su'",
		kernel_umount: 'Kernel Umount',
		kernel_umount_sub: 'Kernel Umount — controla se o kernel desmonta automaticamente os módulos quando não são necessários',
		kernel_umount_warn: 'AVISO:',
		kernel_umount_warn3: '- O "Desmontar Montagens Suspeitas" precisa desta opção ativada para funcionar',
		selinux_hide: 'Ocultar Modificações do SELinux',
		selinux_hide_sub: 'SELinux Hide — sanitiza os resultados de acesso a /sys/fs/selinux para UIDs de apps',
		sec_module_ctrl: 'Controle de Módulos',
		btn_disable_modules: 'Desativar Módulos',
		btn_enable_modules: 'Ativar Módulos',

		// Info
		info_language_label: 'Idioma',
		info_language_title: 'Idioma da Interface',
		info_language_sub: 'Selecione o idioma de exibição',
		info_kernel_features: 'Recursos Ativados no Kernel',
		info_logs: 'Logs do BRENE',

		// Runtime messages
		msg_failed_load: 'Falha ao carregar',
		msg_failed_features: 'Falha ao carregar os recursos ativados',
		msg_failed_logs: 'Falha ao carregar os logs',
		msg_failed_config: 'Falha ao carregar a configuração',
		msg_failed_update: 'Falha ao atualizar a configuração',
		msg_no_reboot: 'Não é necessário reiniciar',
		msg_success: 'Sucesso',
		msg_sus_normal: 'Normal',
		msg_sus_abnormal: 'Anormal',
		msg_yes: 'Sim',
		msg_no: 'Não',
		label_default: 'Padrão:',
		label_spoofed: 'Falsificado:',
	},

	zh: {
		// Tabs
		tab_status: '状态',
		tab_android: 'Android',
		tab_hiding: '隐藏',
		tab_spoofing: '伪装',
		tab_ksu: 'KSU',
		tab_rom: 'ROM',
		tab_advanced: '高级',
		tab_info: '信息',

		// Status
		sec_general: '常规',
		device_model: '设备型号',
		android_version: 'Android 版本',
		kernel_version: '内核版本',
		custom_rom: '第三方 ROM',
		susfs_variant: 'SuSFS 变体',
		sus_status: '..5.u.S 状态',
		sus_desc: "SuSFS 会把可疑路径重定向到一个假定不存在的路径 '..5.u.S'，这是唯一能让各种 syscall 返回的 errno 通过交叉校验的方法；但缺点是，如果该路径本身能被应用写入/创建（已授予 MANAGE_EXTERNAL_STORAGE），那么隐藏它就毫无意义",
		sec_recommendations: '建议',
		rec_global_umount: '- 已启用模块的全局 Umount',
		rec_file_manager: '- 使用具有 root 权限或未被 umount 的文件管理器',
		sec_recommended: '推荐模块',
		sec_incompatible: '不兼容模块',
		status_installed: '状态：已安装',
		status_not_installed: '状态：未安装',
		status_incompatible: '状态：已安装 ❌',

		// Shared words
		word_or: '或',
		word_example: '示例：',

		// Android
		sec_android: 'Android 设置',
		dev_options: '开发者选项',
		dev_options_sub: '启用或禁用开发者选项',
		usb_debug: 'USB 调试',
		usb_debug_sub: '启用或禁用 USB 调试',
		wifi_debug: '无线调试',
		wifi_debug_sub: '启用或禁用无线调试',
		saturation: '最大饱和度',
		saturation_sub: '启用或禁用最大饱和度',

		// Hiding
		sec_path_hiding: '隐藏路径',
		path_note: '重要提示：',
		path_note_sub: '仅对 uid ≥ 10000 且已 umount 的进程生效',
		path_standard: '标准路径：',
		example_detections: '检测示例：',
		path_nonstandard_sdcard: '非标准 /sdcard 路径',
		path_nonstandard_android: '非标准 /sdcard/Android 路径',
		path_data_local_tmp: '/data/local/tmp 路径',
		path_sdcard_android_dmo: '/sdcard/Android/[data | media | obb] 路径',
		sec_mounts_hiding: '隐藏挂载',
		hide_sus_mnts: '对非 su 进程隐藏可疑挂载',
		hide_sus_mnts_sub: '防止 zygote 将可疑挂载缓存在内存中，并对非 su 进程从 /proc/self/[mounts|mountinfo|mountstat] 中隐藏它们',
		umount_sus: '卸载可疑挂载',
		sec_additional_hiding: '其他隐藏',
		hide_sus_ptys: '隐藏可疑 PTY',
		hide_injections: '隐藏可疑注入',
		selinux: 'SELinux 强制模式',
		selinux_sub: '始终使用 SELinux 强制（enforcing）模式',
		sec_manual_mode: '手动模式',
		sus_map_note: '添加的、会被 mmap 的真实文件路径将从 /proc/self/[maps|smaps|smaps_rollup|map_files|mem|pagemap] 中隐藏',
		sus_map_note3: '- 不支持隐藏匿名内存（anon memory）。',
		sus_map_note4: '- 不会隐藏被注入库自身造成的任何 inline hook 或 plt hook',
		sus_map_note5: '- 可能无法规避那些实现了良好注入检测的应用',
		sus_mount_sub: '通过 KernelSU 内置的 kernel umount 将可疑挂载加入 umount 列表',
		sus_path_sub: '添加的路径及其所有子路径，将对已 umount 的应用进程在多个 syscall 中被隐藏',
		sus_path_sub2: '请注意，如果目标路径存在上层挂载（upper mounts），务必添加正确的层（layer），否则可能对目标进程无效',
		sus_path_sub3: "对于始终只读的路径，请通过 'add_sus_path' 添加",
		sus_loop_sub: '与 add_sus_path 的唯一区别是：通过该命令添加的 sus_path，会在应用进程被 zygote 创建并标记为 umount 时，再次被标记为 SUS_PATH',
		sus_loop_sub2: '此外它不检查路径是否存在，只检查是否为空字符串，因此请谨慎添加',
		sus_loop_sub3: "对于频繁修改的路径，可以通过 'add_sus_path_loop' 添加",
		btn_apply: '应用',
		btn_reset: '重置',

		// Spoofing
		sec_spoofing: '伪装功能',
		props_spoof: '伪装 Android 系统属性',
		props_spoof_sub: '伪装部分 Android 系统属性',
		props_spoof_repeat: '每分钟伪装一次 Android 系统属性',
		cmdline_spoof: '/proc/cmdline 或 /proc/bootconfig 伪装',
		cmdline_spoof_sub: '从文本文件伪装 /proc/cmdline (non-gki) 或 /proc/bootconfig (gki) 的输出',
		cmdline_spoof_sub2: '目前没有 root 进程会检测它，而且这种伪装其实帮助不大',
		avc_log: 'AVC 日志伪装',
		avc_log_sub: "将内核 AVC 日志中显示的可疑 tcontext 'su' 伪装为 'u:r:priv_app:s0:c512,c768'",
		avc_log_sub2: '启用此项有时会让开发者在排查权限或 SELinux 问题时难以定位原因，因此建议调试时将其关闭',
		uname_spoof: '伪装 uname',
		uname_spoof_sub: '为所有进程伪装 uname',
		uname_spoof_sub2: "仅伪装 'release' 和 'version'，其余已不再需要",
		custom_uname: '自定义 uname 伪装',
		custom_uname_sub: "为所有进程伪装 uname；将字符串设为 'default' 可让该功能使用原始值",
		sec_vbhash: 'Android Verified Boot 哈希伪装',

		// ROM
		sec_rom: '第三方 ROM',
		hide_custom_rom_paths: '隐藏第三方 ROM 路径',
		hide_rom_note: '如果无效，请为你的应用关闭 umount',
		hide_rom_example: '例如：网页浏览器',
		hide_addon_d: '隐藏 /system/addon.d 路径',
		hide_lineage_strings: '隐藏 LineageOS 字符串',
		spoof_libstagefright: '伪装 /system/lib64/libstagefright.so',
		spoof_libstagefright_sub: '第三方 ROM 使用了自定义的 libstagefright.so',
		rom_props: '移除第三方 ROM 属性',
		rom_props_sub: '部分第三方 ROM 属性',
		pif_props: '移除 Play Integrity Fix 属性',
		pif_props_sub: '部分 Play Integrity Fix 属性',
		hide_framework_res: '隐藏 framework-res.apk',
		hide_framework_res_sub: '使用 SUS MAP 来隐藏它',
		chip_exp: '实验性',

		// Advanced
		sec_advanced: '高级',
		brene_logs: 'BRENE 日志',
		brene_logs_sub: '启用或禁用 BRENE 日志',
		susfs_logs: 'SuSFS 日志',
		susfs_logs_sub: '启用或禁用内核中的 SuSFS 日志',

		// KSU
		sec_ksu: 'KernelSU 功能',
		su_compat: 'SU 兼容',
		su_compat_sub: "SU 兼容模式——允许已授权的应用通过传统的 'su' 命令获取 root",
		kernel_umount: 'Kernel Umount',
		kernel_umount_sub: 'Kernel Umount——控制内核是否在不需要时自动卸载模块',
		kernel_umount_warn: '警告：',
		kernel_umount_warn3: '- “卸载可疑挂载”需要启用此选项才能工作',
		selinux_hide: '隐藏 SELinux 修改',
		selinux_hide_sub: 'SELinux Hide——净化应用 UID 对 /sys/fs/selinux 的访问结果',
		sec_module_ctrl: '模块控制',
		btn_disable_modules: '禁用模块',
		btn_enable_modules: '启用模块',

		// Info
		info_language_label: '语言',
		info_language_title: '界面语言',
		info_language_sub: '选择显示语言',
		info_kernel_features: '内核中已启用的功能',
		info_logs: 'BRENE 日志',

		// Runtime messages
		msg_failed_load: '加载失败',
		msg_failed_features: '加载已启用功能失败',
		msg_failed_logs: '加载日志失败',
		msg_failed_config: '加载配置失败',
		msg_failed_update: '更新配置失败',
		msg_no_reboot: '无需重启',
		msg_success: '成功',
		msg_sus_normal: '正常',
		msg_sus_abnormal: '异常',
		msg_yes: '是',
		msg_no: '否',
		label_default: '默认：',
		label_spoofed: '伪装：',
	},
}

const FALLBACK_LANG = 'en'
const dynamicNodes = []

let currentLang = FALLBACK_LANG
try {
	currentLang = localStorage.getItem('brene_lang') || FALLBACK_LANG
} catch (e) {}
if (!TRANSLATIONS[currentLang]) currentLang = FALLBACK_LANG

// Translate a key with the current language, falling back to english
export function t(key) {
	const table = TRANSLATIONS[currentLang]
	return (table && table[key]) || TRANSLATIONS[FALLBACK_LANG][key] || key
}

// Register text that is built at runtime so it gets re-rendered on language change
export function setDynamicText(element, render) {
	if (!element) return
	dynamicNodes.push({ element, render })
	element.innerText = render()
}

// Register a status span that keeps its color across language changes
export function setStatusText(element, key, color) {
	if (!element) return
	element.removeAttribute('data-i18n')
	element.style.color = color
	setDynamicText(element, () => t(key))
}

export function applyTranslations(lang) {
	if (!TRANSLATIONS[lang]) lang = FALLBACK_LANG
	currentLang = lang

	try {
		localStorage.setItem('brene_lang', lang)
	} catch (e) {}

	document.documentElement.lang = lang
	document.querySelectorAll('[data-i18n]').forEach((element) => {
		const key = element.getAttribute('data-i18n')
		const text = t(key)
		if (text !== undefined) element.textContent = text
	})

	dynamicNodes.forEach(({ element, render }) => {
		element.innerText = render()
	})
}

// Language selector
;(async () => {
	const select = document.getElementById('language-select')
	applyTranslations(currentLang)
	if (!select) return

	select.value = currentLang
	select.addEventListener('change', () => applyTranslations(select.value))
})()

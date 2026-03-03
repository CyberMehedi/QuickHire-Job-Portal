<?php
return [
    'db_host'     => getenv('DB_HOST') ?: '127.0.0.1',
    'db_port'     => getenv('DB_PORT') ?: '3306',
    'db_name'     => getenv('DB_NAME') ?: 'quickhire_full',
    'db_user'     => getenv('DB_USER') ?: 'root',
    'db_password' => getenv('DB_PASS') ?: '',
];

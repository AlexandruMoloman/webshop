import psycopg2

try:
    conn = psycopg2.connect(
        dbname="webstore_db",        # название вашей БД
        user="webstore_user",     # имя пользователя
        password="Goprohero5bus5w",  # пароль
        host="localhost",         # хост
        port="5432"               # порт
    )
    print("Соединение прошло успешно!")
    conn.close()
except Exception as e:
    print("Ошибка соединения:", e)

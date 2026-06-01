# Meme Gallery

Мініпроєкт для ІНДЗ: галерея мемів з FastAPI, HTML, CSS, JavaScript.

## Можливості
- Додавання мемів через посилання на картинку
- Категорії: школа, програмування, тварини, інше
- Вкладки категорій
- Сортування за давністю
- Видалення непотрібних мемів
- Swagger/OpenAPI документація

## Запуск
1. Відкрий папку проєкту у VS Code.
2. Запусти файл `start.bat` або команду:

```bash
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8080
```

3. Відкрий сайт:

```txt
http://127.0.0.1:8080
```

Swagger:

```txt
http://127.0.0.1:8080/docs
```

import os, time, sys
from sqlmodel import Session, create_engine, select
from app.models.car import Car

url = os.environ["DATABASE_URL"]

print("Aguardando Postgres...", flush=True)
engine = create_engine(url)
for i in range(30):
    try:
        conn = engine.connect()
        conn.close()
        break
    except Exception:
        time.sleep(1)
else:
    print("ERRO: Postgres não ficou pronto")
    sys.exit(1)
engine.dispose()

print("Criando tabelas...", flush=True)
from app.database import create_db_and_tables
create_db_and_tables()

engine = create_engine(url)
with Session(engine) as session:
    exists = session.exec(select(Car)).first() is not None
engine.dispose()

if exists:
    print("Banco já populado, pulando seed.", flush=True)
else:
    print("Banco vazio, populando...", flush=True)
    from seed import seed_cars
    seed_cars()

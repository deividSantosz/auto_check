from sqlmodel import Session

def test_list_cars_empty(client):
    resp = client.get("/cars/")
    assert resp.status_code == 200
    assert resp.json() == []

def test_list_cars_with_data(client, test_engine):
    from app.models.car import Car

    with Session(test_engine) as session:
        session.add(Car(
            codigo_fipe="001267-0", marca="Fiat", modelo="Palio", ano=2014,
            preco_fipe=31500.0, imagem_url="http://img", pontos_positivos="Bom",
            pontos_negativos="Ruim", problemas_cronicos="Nada",
            consumo_cidade=10.0, consumo_estrada=13.0, custo_manutencao="Baixo",
            motorizacao="1.0", cambio="Manual", categoria="Hatch"
        ))
        session.commit()

    resp = client.get("/cars/")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) == 1
    assert data[0]["marca"] == "Fiat"

def test_get_car_by_id(client, test_engine):
    from app.models.car import Car

    with Session(test_engine) as session:
        car = Car(
            codigo_fipe="001267-0", marca="Fiat", modelo="Palio", ano=2014,
            preco_fipe=31500.0, imagem_url="http://img", pontos_positivos="Bom",
            pontos_negativos="Ruim", problemas_cronicos="Nada",
            consumo_cidade=10.0, consumo_estrada=13.0, custo_manutencao="Baixo",
            motorizacao="1.0", cambio="Manual", categoria="Hatch"
        )
        session.add(car)
        session.commit()
        car_id = car.id

    resp = client.get(f"/cars/{car_id}")
    assert resp.status_code == 200
    assert resp.json()["id"] == car_id

def test_get_car_not_found(client):
    resp = client.get("/cars/999")
    assert resp.status_code == 404

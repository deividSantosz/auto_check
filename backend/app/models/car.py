from typing import Optional
from sqlmodel import SQLModel, Field

class Car(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    codigo_fipe: str
    marca: str
    modelo: str
    ano: int
    preco_fipe: float
    imagem_url: str  # Mudança de List para String simples para evitar erros de renderização
    pontos_positivos: str
    pontos_negativos: str
    problemas_cronicos: str
    consumo_cidade: Optional[float] = None
    consumo_estrada: Optional[float] = None
    custo_manutencao: Optional[str] = None
    dica_especialista: Optional[str] = None
    motorizacao: Optional[str] = None
    cambio: Optional[str] = None
    categoria: Optional[str] = None
    cilindrada: Optional[str] = None
    alimentacao: Optional[str] = None
    tracao: Optional[str] = None
    cavalaria: Optional[str] = None
    torque: Optional[str] = None
    tipo_motor: Optional[str] = None

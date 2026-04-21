from sqlmodel import Session, SQLModel
from app.database import engine
from app.models.car import Car

def seed_cars():
    
    cars_to_seed = [
        {
            "codigo_fipe": "001267-0", "marca": "Fiat", "modelo": "Palio 1.0 Fire Flex", "ano": 2014, "preco_fipe": 31500.0, "categoria": "Hatch",
            "imagem_url": "https://lh4.googleusercontent.com/proxy/xis9a9ZfNmovAMoghBd148AArWty027blUmyucVMpg4sMSqXHWbibffDrnKcJrM2sFD6vl9Hp4heXQ0YIBo-ozz-OZ4imCPdtFWgUwxS8XmkCztIM7eou4K4XNc",
            "pontos_positivos": "Manutenção extremamente barata com peças disponíveis em qualquer autopeças. O motor Fire é um dos mais robustos da categoria, aguentando desaforos e quilometragens altas com facilidade. Ótima liquidez para revenda.",
            "pontos_negativos": "Acabamento interno simples e com plásticos que geram ruídos precoces. Espaço interno traseiro é apertado para adultos. Isolamento acústico deficiente acima de 80km/h.",
            "problemas_cronicos": "Vazamentos de óleo na junta da tampa de válvulas, desgaste prematuro dos amortecedores traseiros e falhas intermitentes no sensor de nível de combustível.",
            "consumo_cidade": 10.0, "consumo_estrada": 13.0, "custo_manutencao": "Baixo",
            "motorizacao": "1.0 Fire 75cv", "cambio": "Manual 5 marchas", "cilindrada": "1.0",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "75 cv", "torque": "9.9 kgfm"
        },
        {
            "codigo_fipe": "005361-9", "marca": "Volkswagen", "modelo": "Gol 1.6 MSi Flex", "ano": 2015, "preco_fipe": 42800.0, "categoria": "Hatch",
            "imagem_url": "https://imgserver.autocarro.com.br/fotos/grande/1929478_volkswagen-gol-1-6-msi-8v-2015-branca_2f3c85.jpg",
            "pontos_positivos": "Desempenho ágil e torque em baixas rotações, ideal para ultrapassagens. Suspensão com acerto firme que transmite segurança em curvas. Ergonomia alemã com comandos intuitivos e fáceis.",
            "pontos_negativos": "Custo de seguro elevado devido ao alto índice de roubo. Painel de instrumentos simples demais para a faixa de preço. Banco traseiro com pouco espaço para as pernas.",
            "problemas_cronicos": "Ruídos internos nas portas e painel, oxidação precoce do sistema de escapamento e desgaste das buchas da balança dianteira.",
            "consumo_cidade": 10.5, "consumo_estrada": 13.5, "custo_manutencao": "Baixo",
            "motorizacao": "1.6 MSi 104cv", "cambio": "Manual 5 marchas", "cilindrada": "1.6",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "104 cv", "torque": "15.6 kgfm"
        },
        {
            "codigo_fipe": "004383-4", "marca": "Chevrolet", "modelo": "Onix LT 1.0", "ano": 2016, "preco_fipe": 45000.0, "categoria": "Hatch",
            "imagem_url": "https://covimarco.com.br/wp-content/uploads/2021/12/DSCN8169.jpg",
            "pontos_positivos": "Central MyLink pioneira e muito fácil de usar. Conforto de suspensão acima da média dos populares. Design moderno que ainda hoje parece atual e alta facilidade de revenda.",
            "pontos_negativos": "Motor 1.0 antigo sofre em subidas com o carro carregado e ar ligado. Nota baixa em testes de colisão da época (impacto lateral). Consumo poderia ser menor.",
            "problemas_cronicos": "Infiltração de água nos faróis dianteiros, falhas na bobina de ignição e ruídos crônicos no acabamento plástico da coluna B.",
            "consumo_cidade": 9.5, "consumo_estrada": 12.5, "custo_manutencao": "Baixo",
            "motorizacao": "1.0 SPE/4 80cv", "cambio": "Manual 5 marchas", "cilindrada": "1.0",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "80 cv", "torque": "9.8 kgfm"
        },
        {
            "codigo_fipe": "015104-1", "marca": "Hyundai", "modelo": "HB20 Comfort 1.0 Turbo", "ano": 2017, "preco_fipe": 51200.0, "categoria": "Hatch",
            "imagem_url": "https://blog.olhonocarro.com.br/wp-content/uploads/2024/02/hyundai-hb20-comfort-2017-frente.jpg",
            "pontos_positivos": "Motor turbo oferece fôlego extra em rodovias e agilidade no trânsito urbano. Garantia de 5 anos traz confiança no mercado de usados. Acabamento interno com materiais de qualidade superior.",
            "pontos_negativos": "Suspensão traseira costuma bater no final de curso com carga total. Custo das revisões obrigatórias em concessionária tende a ser salgado. Posição de dirigir muito baixa para alguns perfis.",
            "problemas_cronicos": "Desgaste precoce do kit de embreagem, trepidação nos discos de freio originais e folgas na caixa de direção mecânica.",
            "consumo_cidade": 11.5, "consumo_estrada": 14.0, "custo_manutencao": "Médio",
            "motorizacao": "1.0 Turbo 105cv", "cambio": "Manual 6 marchas", "cilindrada": "1.0",
            "tipo_motor": "3 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "105 cv", "torque": "15 kgfm"
        },
        {
            "codigo_fipe": "002130-0", "marca": "Toyota", "modelo": "Corolla XEi 2.0 Aut.", "ano": 2012, "preco_fipe": 62500.0, "categoria": "Sedan",
            "imagem_url": "https://s3.ecompletocarros.dev/images/lojas/232/veiculos/197182/veiculoInfoVeiculoImagesMobile/vehicle_image_1719239674_409e3582a8a09f6ab488b0b1d3ae4bea.jpeg",
            "pontos_positivos": "Inquebrável sob uso normal, oferece o melhor pós-venda do Brasil. Conforto de rodagem exemplar e isolamento acústico de sedan médio premium. Porta-malas generoso para viagens em família.",
            "pontos_negativos": "Câmbio de 4 marchas é defasado, prioriza economia mas 'amarra' o motor 2.0. Falta de controles eletrônicos de estabilidade (ESP) nesta geração. Seguro caro para donos jovens.",
            "problemas_cronicos": "Dificuldade de partida a frio com 100% etanol, desgaste excessivo do couro sintético do volante e barulho nos pinos das pinças de freio dianteiras.",
            "consumo_cidade": 9.0, "consumo_estrada": 12.0, "custo_manutencao": "Médio",
            "motorizacao": "2.0 VVT-i 153cv", "cambio": "Automático 4 marchas", "cilindrada": "2.0",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "153 cv", "torque": "20.7 kgfm"
        },
        {
            "codigo_fipe": "017044-5", "marca": "Jeep", "modelo": "Renegade Sport 1.8", "ano": 2016, "preco_fipe": 68900.0, "categoria": "SUV",
            "imagem_url": "https://cdn.buttercms.com/Q6q5yretSbaJ0JzISxqr",
            "pontos_positivos": "Estrutura robusta e sensação de segurança de carro superior. Acabamento interno macio ao toque (soft touch) raro no segmento. Estilo clássico Jeep que mantém o valor.",
            "pontos_negativos": "Porta-malas é um dos menores da categoria, frustrando famílias. Motor 1.8 é fraco para o peso do carro, gerando consumo alto de combustível tanto em cidade quanto estrada.",
            "problemas_cronicos": "O famoso problema do trocador de calor do câmbio que pode destruir a transmissão se não houver manutenção preventiva. Falhas nos sensores de monitoramento dos pneus.",
            "consumo_cidade": 8.0, "consumo_estrada": 10.5, "custo_manutencao": "Alto",
            "motorizacao": "1.8 E.torQ 132cv", "cambio": "Automático 6 marchas", "cilindrada": "1.8",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "132 cv", "torque": "19.1 kgfm"
        },
        {
            "codigo_fipe": "021280-6", "marca": "Honda", "modelo": "Civic LXL 1.8", "ano": 2011, "preco_fipe": 52000.0, "categoria": "Sedan",
            "imagem_url": "https://s3.ecompletocarros.dev/images/lojas/125/veiculos/200528/veiculoInfoVeiculoImagesMobile/vehicle_image_1720114470_44d4a60c2889439eeea8d5fdce1121a9.jpeg",
            "pontos_positivos": "Painel em dois andares futurista e posição de dirigir esportiva. Suspensão independente nas 4 rodas (multilink) oferece a melhor estabilidade da categoria. Motor i-VTEC muito confiável.",
            "pontos_negativos": "Porta-malas muito pequeno para um sedan (apenas 340 litros). Suspensão rígida pode ser desconfortável em cidades com asfalto ruim. Consumo elevado de combustível.",
            "problemas_cronicos": "Ruídos no sistema de direção hidráulica, trincas precoces nos coxins do motor e falhas no marcador de combustível.",
            "consumo_cidade": 8.5, "consumo_estrada": 12.0, "custo_manutencao": "Médio",
            "motorizacao": "1.8 i-VTEC 140cv", "cambio": "Automático 5 marchas", "cilindrada": "1.8",
            "tipo_motor": "4 cilindros em linha", "alimentacao": "Injeção Multiponto", "tracao": "Dianteira", "cavalaria": "140 cv", "torque": "17.7 kgfm"
        },
        {
            "codigo_fipe": "021295-4", "marca": "Honda", "modelo": "City LX 1.5", "ano": 2014, "preco_fipe": 48000.0, "categoria": "Sedan",
            "imagem_url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDSALxF7mBgxnSmNs-gufTNdgrLOPWmC8T8J_NkcKeFPQJXClbOHCo7txcjXKCMAomX8DDf7hqP7fakekf7bY9yPQCPbgCAulBpL_vmy1Ovq7uyRqFI9fzV_iMTBJRgiM-8R-JyAclIfE/s1600/Novo-Honda-City-2014+(4).jpg",
            "pontos_positivos": "Espaço interno traseiro surpreendente, superior a muitos sedans médios. Porta-malas enorme e muito prático. Mecânica Honda 'tanque de guerra' e consumo de combustível racional.",
            "pontos_negativos": "Isolamento acústico é a principal reclamação; escuta-se muito o barulho do asfalto e motor. Suspensão traseira seca que pula em lombadas. Acabamento simples demais.",
            "problemas_cronicos": "Barulhos no painel e forros de porta, infiltração de poeira pela tampa traseira e folgas na suspensão dianteira.",
            "consumo_cidade": 10.5, "consumo_estrada": 13.5, "custo_manutencao": "Médio",
            "motorizacao": "1.5 i-VTEC 116cv", "cambio": "Automático 5 marchas", "cilindrada": "1.5", "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "116 cv", "torque": "14.8 kgfm"
        },
        {
            "codigo_fipe": "002161-0", "marca": "Toyota", "modelo": "Etios XLS 1.5 hatch", "ano": 2015, "preco_fipe": 43000.0, "categoria": "Hatch",
            "imagem_url": "https://quatrorodas.abril.com.br/wp-content/uploads/2016/11/57619d840e2163457517bb6aqr-682-etios-05-tif.jpeg?quality=70&strip=all&strip=all",
            "pontos_positivos": "Melhor dirigibilidade da categoria, com direção elétrica muito leve e câmbio preciso. Conjunto mecânico Toyota extremamente confiável. Silencioso e econômico.",
            "pontos_negativos": "Painel central de difícil leitura e visual muito polêmico tanto interno quanto externo. Acabamento despojado e falta de itens tecnológicos comuns na época.",
            "problemas_cronicos": "Odor desagradável no sistema de ar-condicionado, desgaste precoce do kit de embreagem e estalos na coluna de direção.",
            "consumo_cidade": 11.0, "consumo_estrada": 14.0, "custo_manutencao": "Baixo",
            "motorizacao": "1.5 16V 96cv", "cambio": "Manual 5 marchas", "cilindrada": "1.5", "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "96 cv", "torque": "13.9 kgfm"
        },
        {
            "codigo_fipe": "025184-4", "marca": "Nissan", "modelo": "March SV 1.6", "ano": 2015, "preco_fipe": 41500.0, "categoria": "Hatch",
            "imagem_url": "https://www.autoentusiastas.com.br/ae/wp-content/uploads/2015/04/Nissan-March-3-cilindros-18.jpg",
            "pontos_positivos": "Relação peso/potência excelente que o torna um 'foguetinho' na cidade. Facilidade extrema de manobrar. Motor 1.6 de alumínio com corrente de comando muito moderno.",
            "pontos_negativos": "Porta-malas minúsculo e espaço traseiro limitado. Acabamento plástico simples com encaixes que podem apresentar folgas. Suspensão barulhenta.",
            "problemas_cronicos": "Falha precoce na bomba de combustível, ruídos nos vidros dianteiros e desgaste rápido dos coxins de câmbio.",
            "consumo_cidade": 11.5, "consumo_estrada": 14.5, "custo_manutencao": "Baixo",
            "motorizacao": "1.6 16V 111cv", "cambio": "Manual 5 marchas", "cilindrada": "1.6", "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "111 cv", "torque": "15.1 kgfm"
        },
        {
            "codigo_fipe": "015079-7", "marca": "Hyundai", "modelo": "i30 2.0", "ano": 2011, "preco_fipe": 46000.0, "categoria": "Hatch",
            "imagem_url": "https://quatrorodas.abril.com.br/wp-content/uploads/2024/04/i30-GLS-2.0-16V-modelo-2011-da-Hyundai-durante-teste-comparativo-da-revista-Qua.jpg?quality=70&strip=info",
            "pontos_positivos": "Design atemporal e lista de equipamentos recheada (teto solar, 8 airbags, etc). Estabilidade em curvas de referência na categoria. Ótimo desempenho do motor 2.0.",
            "pontos_negativos": "Suspensão muito rígida aliada a pneus de perfil baixo sofre muito no Brasil. Custo das peças de reposição original é elevado. Consumo de combustível alto na cidade.",
            "problemas_cronicos": "Barulhos na caixa de direção elétrica, quebra precoce do chicote do teto solar e desgaste dos botões internos (descascam).",
            "consumo_cidade": 8.0, "consumo_estrada": 11.0, "custo_manutencao": "Médio",
            "motorizacao": "2.0 16V 145cv", "cambio": "Automático 4 marchas", "cilindrada": "2.0", "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "145 cv", "torque": "19 kgfm"
        },
        {
            "codigo_fipe": "004245-5", "marca": "Chevrolet", "modelo": "Astra Hatch 2.0", "ano": 2011, "preco_fipe": 38000.0, "categoria": "Hatch",
            "imagem_url": "https://uploads.vrum.com.br/2023/09/c4a3d691-astra-hatch-ss-2.0-modelo-2006-preto-de-frente-estatico-no-asfalto.jpg",
            "pontos_positivos": "Conforto de rodagem insuperável na sua faixa de preço. Manutenção muito barata com peças compartilhadas por diversos modelos GM. Motor 2.0 torqueiro e valente.",
            "pontos_negativos": "Projeto muito antigo com interior datado dos anos 90. Consumo elevado de combustível, principalmente com etanol. Ergonomia ultrapassada.",
            "problemas_cronicos": "Vazamentos crônicos de óleo pela tampa de válvulas plástica, problemas no condensador do ar-condicionado e desgaste dos rolamentos de rodas.",
            "consumo_cidade": 7.5, "consumo_estrada": 10.5, "custo_manutencao": "Baixo",
            "motorizacao": "2.0 8V 140cv", "cambio": "Manual 5 marchas", "cilindrada": "2.0", "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "140 cv", "torque": "19.7 kgfm"
        },
        {
            "codigo_fipe": "001353-6", "marca": "Fiat", "modelo": "Punto 1.4", "ano": 2013, "preco_fipe": 39500.0, "categoria": "Hatch",
            "imagem_url": "https://cdn.motor1.com.br/images/mgl/RLyqP/s1/4x3/novo-fiat-punto-2013-confira-as-novidades-versoes-precos-e-galeria-de-fotos.webp",
            "pontos_positivos": "Design italiano belíssimo assinado por Giugiaro. Ótimo acabamento interno para um hatch compacto. Direção comunicativa e prazerosa ao dirigir.",
            "pontos_negativos": "Motor 1.4 é subdimensionado para o peso do carro, resultando em desempenho moroso. Espaço traseiro e porta-malas são apenas razoáveis.",
            "problemas_cronicos": "Quebra frequente das maçanetas internas, falhas no sensor de temperatura externa e problemas no sistema de arrefecimento (mangueiras).",
            "consumo_cidade": 9.0, "consumo_estrada": 12.0, "custo_manutencao": "Baixo",
            "motorizacao": "1.4 Fire 88cv", "cambio": "Manual 5 marchas", "cilindrada": "1.4",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "88 cv", "torque": "12.5 kgfm"
        },
        {
            "codigo_fipe": "005324-4", "marca": "Volkswagen", "modelo": "Polo Sedan 1.6", "ano": 2012, "preco_fipe": 41000.0, "categoria": "Sedan",
            "imagem_url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirQt4Z-f9UuAlmdHjyxT6ONNKmdOhZ6R3o389pMyLOaOIfllEKlNUIBAZjtdFBXVzVxkshKuJk1BHX79o8WBbaF0DQ3voSHMp77X4JSKku_CT8lINVksgX1RQjGnwvV8kfU6gYFIgs4v4/s1600/Volkswagen+Polo+-+fim+de+linha+(7).jpg",
            "pontos_positivos": "Qualidade construtiva de sedan premium em um compacto. Câmbio manual com os melhores engates do mercado. Dirigibilidade sólida e segura em altas velocidades.",
            "pontos_negativos": "Custo de manutenção de alguns itens específicos é caro. Visual externo ficou cansado com o tempo. Espaço interno traseiro é justo demais.",
            "problemas_cronicos": "Falhas no sensor de rotação, vazamentos de óleo na base do filtro e ruídos na suspensão dianteira (buchas da barra estabilizadora).",
            "consumo_cidade": 9.5, "consumo_estrada": 13.0, "custo_manutencao": "Médio",
            "motorizacao": "1.6 104cv", "cambio": "Manual 5 marchas", "cilindrada": "1.6",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "104 cv", "torque": "15.6 kgfm"
        },
        {
            "codigo_fipe": "003362-6", "marca": "Ford", "modelo": "Focus Sedan 2.0", "ano": 2011, "preco_fipe": 44500.0, "categoria": "Sedan",
            "imagem_url": "https://s3.ecompletocarros.dev/images/lojas/375/veiculos/146922/veiculoInfoVeiculoImagesMobile/vehicle_image_1685251266_d41d8cd98f00b204e9800998ecf8427e.jpeg",
            "pontos_positivos": "Suspensão traseira Multilink que oferece o melhor equilíbrio entre conforto e estabilidade do mundo. Direção eletro-hidráulica precisa. Ótimo espaço interno.",
            "pontos_negativos": "Câmbio automático de 4 marchas tira o brilho do motor Duratec. Desvalorização acentuada por conta da saída da Ford do país. Algumas peças podem demorar a chegar.",
            "problemas_cronicos": "Quebra frequente dos coxins hidráulicos do motor, folga na caixa de direção e problemas no reservatório de expansão do arrefecimento.",
            "consumo_cidade": 7.0, "consumo_estrada": 10.0, "custo_manutencao": "Alto",
            "motorizacao": "2.0 145cv", "cambio": "Automático 4 marchas", "cilindrada": "2.0",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "145 cv", "torque": "19 kgfm"
        },
        {
            "codigo_fipe": "023126-6", "marca": "Renault", "modelo": "Logan 1.6", "ano": 2014, "preco_fipe": 37000.0, "categoria": "Sedan",
            "imagem_url": "https://cdn.oantagonista.com/uploads/2024/08/Nov-Renault-Logan-Dynamique-34.jpg",
            "pontos_positivos": "Espaço interno de sedan médio em um preço de compacto. Porta-malas cavernoso de 510 litros. Manutenção simples e barata com motor K4M.",
            "pontos_negativos": "Acabamento interno com materiais simples e design espartano. Isolamento acústico fraco que deixa passar muito ruído para a cabine. Ergonomia dos botões é estranha.",
            "problemas_cronicos": "Barulhos crônicos nos bancos e painéis, vazamentos na bomba d'água e problemas no sensor de temperatura.",
            "consumo_cidade": 10.0, "consumo_estrada": 13.0, "custo_manutencao": "Baixo",
            "motorizacao": "1.6 106cv", "cambio": "Manual 5 marchas", "cilindrada": "1.6",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "106 cv", "torque": "15.5 kgfm"
        },
        {
            "codigo_fipe": "011099-0", "marca": "Citroën", "modelo": "C3 1.6", "ano": 2013, "preco_fipe": 38500.0, "categoria": "Hatch",
            "imagem_url": "https://cdn.autopapo.com.br/box/uploads/2022/08/24171242/citroen-c3-2013-vermelho-frente-visto-de-cima.jpg",
            "pontos_positivos": "Design diferenciado com para-brisa Zenith que amplia o campo de visão. Direção elétrica levíssima ideal para mulheres e uso urbano. Bom nível de equipamentos de série.",
            "pontos_negativos": "Suspensão dianteira frágil para o asfalto brasileiro. Custo de peças de acabamento e mecânica mais caro que rivais populares. Desvalorização alta.",
            "problemas_cronicos": "Falhas no sistema elétrico (luzes e sensores), desgaste prematuro das buchas da balança e problemas no sistema de arrefecimento.",
            "consumo_cidade": 9.5, "consumo_estrada": 12.5, "custo_manutencao": "Médio",
            "motorizacao": "1.6 122cv", "cambio": "Manual 5 marchas", "cilindrada": "1.6",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "122 cv", "torque": "16.4 kgfm"
        },
        {
            "codigo_fipe": "002093-1", "marca": "Toyota", "modelo": "Hilux 3.0 DIESEL", "ano": 2012, "preco_fipe": 125000.0, "categoria": "Picape",
            "imagem_url": "https://s2-autoesporte.glbimg.com/RJvrcU1I07DgzPjE5CBNwn09F-E=/0x0:620x413/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_cf9d035bf26b4646b105bd958f32089d/internal_photos/bs/2020/h/O/fKNNSmT0aEJR6kdXyGoQ/2018-06-07-hiluxfrente.jpg",
            "pontos_positivos": "Tanque de guerra, durabilidade extrema em condições de trabalho pesado. Tração 4x4 robusta. Valor de revenda imbatível no mercado de picapes.",
            "pontos_negativos": "Conforto limitado para passageiros traseiros (pula muito). Falta de estabilidade em altas velocidades. Custo altíssimo de bicos e bomba de diesel.",
            "problemas_cronicos": "Entupimento de bicos injetores por diesel ruim, folga na coluna de direção e desgaste da turbina em modelos mal mantidos.",
            "consumo_cidade": 9.0, "consumo_estrada": 11.5, "custo_manutencao": "Alto",
            "motorizacao": "3.0 Diesel", "cambio": "Automático 5 marchas", "cilindrada": "3.0",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção Direta", "tracao": "4x4", "cavalaria": "171 cv", "torque": "36.7 kgfm"
        },
        {
            "codigo_fipe": "004419-9", "marca": "Chevrolet", "modelo": "Cruze 1.8", "ano": 2014, "preco_fipe": 58000.0, "categoria": "Sedan",
            "imagem_url": "https://s3.ecompletocarros.dev/images/lojas/375/veiculos/257008/veiculoInfoVeiculoImagesMobile/vehicle_image_1759519107_d41d8cd98f00b204e9800998ecf8427e.jpeg",
            "pontos_positivos": "Nível de segurança altíssimo com diversos airbags e controles eletrônicos. Conforto de sedan de luxo e ótima estabilidade. Design que ainda impõe respeito.",
            "pontos_negativos": "Motor 1.8 Ecotec é 'gastão' para o desempenho que entrega. Câmbio automático de 6 marchas às vezes fica indeciso. Peças originais caras.",
            "problemas_cronicos": "Falha no trocador de calor do motor, problemas na bobina de ignição e ruídos crônicos no sistema de freios (pastilhas).",
            "consumo_cidade": 8.5, "consumo_estrada": 11.5, "custo_manutencao": "Médio",
            "motorizacao": "1.8 144cv", "cambio": "Automático 6 marchas", "cilindrada": "1.8",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "144 cv", "torque": "18.9 kgfm"
        },
        {
            "codigo_fipe": "005391-0", "marca": "Volkswagen", "modelo": "Up! TSI", "ano": 2016, "preco_fipe": 52000.0, "categoria": "Hatch",
            "imagem_url": "https://cdn.autopapo.com.br/box/uploads/2025/06/27162121/volkswagen-up-tsi-2016-branco-frente-lateral.jpeg",
            "pontos_positivos": "Relação desempenho/consumo imbatível no Brasil. Tecnologia de injeção direta e turbo moderna. Segurança estrutural de alto nível.",
            "pontos_negativos": "Visual de 'caixa de sapato' que não agrada a todos. Espaço interno traseiro minúsculo. Manutenção exige óleo e combustível de excelente qualidade.",
            "problemas_cronicos": "Vazamento precoce na bomba d'água, carbonização de válvulas e ruídos metálicos no motor em marcha lenta.",
            "consumo_cidade": 13.5, "consumo_estrada": 16.0, "custo_manutencao": "Médio",
            "motorizacao": "1.0 TSI 105cv", "cambio": "Manual 5 marchas", "cilindrada": "1.0",
            "tipo_motor": "3 cilindros", "alimentacao": "Injeção Direta", "tracao": "Dianteira", "cavalaria": "105 cv", "torque": "16.8 kgfm"
        },
        {
            "codigo_fipe": "003390-1", "marca": "Ford", "modelo": "Ka 1.0 hatch", "ano": 2015, "preco_fipe": 39000.0, "categoria": "Hatch",
            "imagem_url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSJxMvMTfHfdGOt_wjwGPXrI7NHcPGyGpSKTQ55IPc2uH1sWkbTHLFOmfjCL00Mh6WiiQzr5n6wWBOUd-_1lllZHGjcOyl62vbKfymeGxOEGknOqRptelzYokwGx26caX65DbJGntf1XtZ/s1600-rw/Novo-Ford-Ka-2015+(3).jpg",
            "pontos_positivos": "Motor 3 cilindros elástico e muito econômico na cidade. Conforto de suspensão muito bem calibrado. Design moderno e interior funcional.",
            "pontos_negativos": "Acabamento plástico muito simples que risca fácil. Problemas de pós-venda após a Ford fechar fábricas. Isolamento acústico mediano.",
            "problemas_cronicos": "Problemas graves no sistema de arrefecimento (mangueiras que estouram), trepidação na embreagem e falhas no sensor de oxigênio.",
            "consumo_cidade": 12.0, "consumo_estrada": 14.5, "custo_manutencao": "Baixo",
            "motorizacao": "1.0 85cv", "cambio": "Manual 5 marchas", "cilindrada": "1.0",
            "tipo_motor": "3 cilindros", "alimentacao": "Injeção", "tracao": "Dianteira", "cavalaria": "85 cv", "torque": "10.7 kgfm"
        },
        {
            "codigo_fipe": "022108-2", "marca": "Mitsubishi", "modelo": "Pajero TR4", "ano": 2012, "preco_fipe": 55000.0, "categoria": "SUV",
            "imagem_url": "https://www.autocerto.com/fotos/3444/3674945/1_025314.jpg",
            "pontos_positivos": "Puro sangue off-road, vai onde nenhum outro SUV desta lista vai. Dimensões compactas ideais para trilhas. Robustez Mitsubishi de renome.",
            "pontos_negativos": "Consumo de combustível assustadoramente alto (bebe muito). Conforto de asfalto é ruim, o carro balança e pula muito. Espaço interno e porta-malas são minúsculos.",
            "problemas_cronicos": "Dificuldade de engate na tração 4x4 por falta de uso, folga nos diferenciais e barulhos crônicos no acabamento interno.",
            "consumo_cidade": 6.5, "consumo_estrada": 9.0, "custo_manutencao": "Alto",
            "motorizacao": "2.0 140cv", "cambio": "Automático 4 marchas", "cilindrada": "2.0",
            "tipo_motor": "4 cilindros", "alimentacao": "Injeção", "tracao": "4x4", "cavalaria": "140 cv", "torque": "19.6 kgfm"
        }
    ]

    print("🌱 Resetando tabelas para novo formato rico com CATEGORIA...")
    SQLModel.metadata.drop_all(engine)
    SQLModel.metadata.create_all(engine)
    
    with Session(engine) as session:
        print(f"🌱 Populando {len(cars_to_seed)} veículos com descrições detalhadas e categorias...")
        for data in cars_to_seed:
            car = Car(**data)
            session.add(car)
            print(f"✅ Adicionado: {data['marca']} {data['modelo']} ({data['categoria']})")
        
        session.commit()
        print(f"\n🚀 Sucesso! 22 carros cadastrados com informações completas.")

if __name__ == "__main__":
    seed_cars()

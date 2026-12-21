/* Dados comerciais atualizados pelas duas planilhas da My Fix.
 * A base já incorpora margem e reserva; não publique as planilhas no GitHub Pages.
 * Os valores de base e ajustes são públicos em um site estático. */
const CONFIG={whatsapp:WHATSAPP,...{
  "descMarcas": 100,
  "descMarcasExtra": 50,
  "bateria": {
    "bonus": 50,
    "bonusMin": 95,
    "neutroMin": 84
  },
  "cor": {
    "17": {
      "Azul-névoa": 100,
      "Sálvia": 100,
      "Lavanda": 50
    },
    "16 Plus": {
      "Rosa": 100,
      "Verde-acinzentado": 100,
      "Ultramarino": 100
    },
    "16": {
      "Rosa": 100,
      "Verde-acinzentado": 100,
      "Ultramarino": 100
    },
    "15 Plus": {
      "Verde": 150,
      "Amarelo": 150
    },
    "15": {
      "Verde": 150,
      "Amarelo": 150
    },
    "14 Plus": {
      "Amarelo": 150,
      "(PRODUCT)RED": 150
    },
    "14": {
      "Amarelo": 100,
      "(PRODUCT)RED": 100
    },
    "13 Pro Max": {
      "Verde-alpino": 100
    },
    "13 Pro": {
      "Verde-alpino": 100
    },
    "13": {
      "Verde": 100,
      "(PRODUCT)RED": 100
    }
  },
  "caixa": {
    "sim": 0,
    "nao": -50
  },
  "caixaNao": {
    "18 Pro Max": -50,
    "18 Pro": -50,
    "17 Pro Max": -150,
    "17 Pro": -150,
    "17": -150,
    "16 Pro Max": -100,
    "16 Pro": -100,
    "16 Plus": -100,
    "16": -100,
    "15 Pro Max": -50,
    "15 Pro": -50,
    "15 Plus": -50,
    "15": -50,
    "14 Pro Max": -50,
    "14 Pro": -50,
    "14 Plus": -50,
    "14": -50,
    "13 Pro Max": -50,
    "13 Pro": -50,
    "13": -50
  },
  "cabo": {
    "sim": 50,
    "nao": -50
  }
}};

// Custo da troca de bateria por modelo.
const BAT={
  "17 Pro Max": 500,
  "17 Pro": 500,
  "17": 500,
  "16 Pro Max": 300,
  "16 Pro": 300,
  "16 Plus": 300,
  "16": 300,
  "15 Pro Max": 300,
  "15 Pro": 300,
  "15 Plus": 200,
  "15": 200,
  "14 Pro Max": 200,
  "14 Pro": 200,
  "14 Plus": 200,
  "14": 200,
  "13 Pro Max": 200,
  "13 Pro": 200,
  "13": 200
};

// Valor-base líquido por modelo e armazenamento (GB).
const BASE={
  "17 Pro Max": {
    "256": 6600,
    "512": 7200,
    "1024": 7200,
    "2048": 7200
  },
  "17 Pro": {
    "256": 6100,
    "512": 6200,
    "1024": 6200
  },
  "17": {
    "256": 4300,
    "512": 4700
  },
  "16 Pro Max": {
    "256": 4800,
    "512": 5200,
    "1024": 5200
  },
  "16 Pro": {
    "128": 4300,
    "256": 4500,
    "512": 4500,
    "1024": 4500
  },
  "16 Plus": {
    "128": 3800,
    "256": 4000,
    "512": 4100
  },
  "16": {
    "128": 3500,
    "256": 3900,
    "512": 3900
  },
  "15 Pro Max": {
    "256": 3900,
    "512": 4200,
    "1024": 4300
  },
  "15 Pro": {
    "128": 3500,
    "256": 3700,
    "512": 3700,
    "1024": 3800
  },
  "15 Plus": {
    "128": 2800,
    "256": 3000,
    "512": 3000
  },
  "15": {
    "128": 2600,
    "256": 2900,
    "512": 3000
  },
  "14 Pro Max": {
    "128": 2900,
    "256": 3100,
    "512": 3100,
    "1024": 3100
  },
  "14 Pro": {
    "128": 2700,
    "256": 2900,
    "512": 2900,
    "1024": 2900
  },
  "14 Plus": {
    "128": 2100,
    "256": 2300,
    "512": 2300
  },
  "14": {
    "128": 1800,
    "256": 2100,
    "512": 2100
  },
  "13 Pro Max": {
    "128": 2400,
    "256": 2600,
    "512": 2700,
    "1024": 2700
  },
  "13 Pro": {
    "128": 2300,
    "256": 2500,
    "512": 2500,
    "1024": 2500
  },
  "13": {
    "128": 1700,
    "256": 1900,
    "512": 1900
  }
};

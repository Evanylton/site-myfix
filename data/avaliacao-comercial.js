/* Dados comerciais: valores-base líquidos atualizados com as margens vigentes.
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
  // Ajustes cumulativos por geração. A obrigatoriedade é uma restrição, não um desconto.
  "acessorios": {
    "18": {
      "caixa": {
        "obrigatoria": true,
        "sim": 0,
        "nao": 0
      },
      "cabo": {
        "sim": 0,
        "nao": 0
      }
    },
    "17": {
      "caixa": {
        "obrigatoria": false,
        "sim": 0,
        "nao": -100
      },
      "cabo": {
        "sim": 0,
        "nao": 0
      }
    },
    "16": {
      "caixa": {
        "obrigatoria": false,
        "sim": 50,
        "nao": -100
      },
      "cabo": {
        "sim": 50,
        "nao": 0
      }
    },
    "15": {
      "caixa": {
        "obrigatoria": false,
        "sim": 50,
        "nao": -50
      },
      "cabo": {
        "sim": 50,
        "nao": 0
      }
    },
    "14": {
      "caixa": {
        "obrigatoria": false,
        "sim": 50,
        "nao": -50
      },
      "cabo": {
        "sim": 50,
        "nao": 0
      }
    },
    "13": {
      "caixa": {
        "obrigatoria": false,
        "sim": 50,
        "nao": -50
      },
      "cabo": {
        "sim": 50,
        "nao": 0
      }
    }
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
    "256": 6800,
    "512": 7500,
    "1024": 7500,
    "2048": 7500
  },
  "17 Pro": {
    "256": 6100,
    "512": 6300,
    "1024": 6300
  },
  "17": {
    "256": 4400,
    "512": 4900
  },
  "16 Pro Max": {
    "256": 4900,
    "512": 5300,
    "1024": 5400
  },
  "16 Pro": {
    "128": 4400,
    "256": 4600,
    "512": 4600,
    "1024": 4600
  },
  "16 Plus": {
    "128": 3900,
    "256": 4100,
    "512": 4200
  },
  "16": {
    "128": 3500,
    "256": 3900,
    "512": 4000
  },
  "15 Pro Max": {
    "256": 3900,
    "512": 4200,
    "1024": 4300
  },
  "15 Pro": {
    "128": 3500,
    "256": 3700,
    "512": 3800,
    "1024": 3900
  },
  "15 Plus": {
    "128": 2800,
    "256": 3000,
    "512": 3100
  },
  "15": {
    "128": 2600,
    "256": 2900,
    "512": 3100
  },
  "14 Pro Max": {
    "128": 3000,
    "256": 3200,
    "512": 3300,
    "1024": 3300
  },
  "14 Pro": {
    "128": 2800,
    "256": 3000,
    "512": 3100,
    "1024": 3100
  },
  "14 Plus": {
    "128": 2100,
    "256": 2300,
    "512": 2400
  },
  "14": {
    "128": 1900,
    "256": 2100,
    "512": 2200
  },
  "13 Pro Max": {
    "128": 2500,
    "256": 2700,
    "512": 2800,
    "1024": 2800
  },
  "13 Pro": {
    "128": 2300,
    "256": 2500,
    "512": 2600,
    "1024": 2600
  },
  "13": {
    "128": 1700,
    "256": 1900,
    "512": 1900
  }
};

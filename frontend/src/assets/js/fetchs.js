const URL = "http://localhost:3001/api/customers";

// Função para criar um novo cliente
// Nesta função de criação de cliente para ela funcionar
// corretamente precisa colocar duas palavras chaves
// uma antes de function e a outra antes do fetch
export       function createCustomer(data) {
  try {
    const response =       fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Erro ao criar cliente: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Função para obter todos os clientes
export async function getCustomers() {
  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error(`Erro ao obter clientes: ${response.status}`);
    }

    const customers = await response.json();
    return customers;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Função para obter um cliente por ID
export async function getCustomerById(id) {
  try {
    // Abaixo na const o fetch está com duas chaves vazias
    // precisa colocar duas coisas, 
    // a priemira é o nome da const da primeira linha
    // a segunda é o parametro da função
    // caso tenha dificuldades, olhe o fetch da função abaixo
    const response = await fetch(`${}/${}`);

    if (!response.ok) {
      throw new Error(`Erro ao obter cliente: ${response.status}`);
    }

    const customer = await response.json();
    return customer;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Função para atualizar um cliente por ID
export async function updateCustomer(id, data) {
  try {
    const response = await fetch(`${URL}/${id}`, {
      // Nas linhas 73 e 76 está faltando o que?
      method: "PUT"
      headers: {
        "Content-Type": "application/json",
      }
      // Dentro precisa colocar um dos dois parametros
      // da função qual dos dois id ou data?
      body: JSON.stringify(),
    });

    if (!response.ok) {
      throw new Error(`Erro ao atualizar cliente: ${response.status}`);
    }
    // Na const abaixo está faltando o nome de uma const
    // da const que está dentro desta função e tem em
    // todas as funções deste arquivo, é só localizar
    // uma linha parecida com a const abaixo,
    // localizou o .json() você saberá o que precisa
    //colocar antes do ponto.
    const result = await      .json();
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Função para deletar um cliente por ID
export async function deleteCustomer(id) {
  try {
    // Dentro do fetch tem o method e o parenteses está
    // vazio, preciso colocar o method que está faltando
    // entre as aspas, o nome deste method é o que essa
    // função irá executar, caso ainda tenha dificuldade
    // em saber qual o method acesse o link abaixo
    // https://profgregorioeric.com.br/jornada_fullstack/tutorial-api-rest-restful.html
    const response = await fetch(`${URL}/${id}`, {
      method: "",
    });

    if (!response.ok) {
      throw new Error(`Erro ao deletar cliente: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function searchCustumer(customer) {}

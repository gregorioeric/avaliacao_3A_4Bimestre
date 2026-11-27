import CustomerModel from "../models/customer.model.js";

class CustomerService {
  async create(customer) {
    // O CustomerModel.create() conversa com o banco de dados e por isso
    // é assíncrono. Qual palavra está faltando antes do CustomerModel
    // para que a const result receba o resultado e não uma Promise?
    // Dica: a função create já tem o async, falta o seu "par".
    const result =          CustomerModel.create(customer);

    // Nesta condição está faltando um operador de comparação entre
    // o result.affectedRows e o 0. Qual operador precisa ser colocado?
    // Dica: affectedRows é a quantidade de linhas afetadas no banco,
    // se o cadastro deu certo ela é MAIOR que zero.
    if (!result.affectedRows      0) {
      return false;
    }
    return result;
  }

  async findAll() {
    // Mesma situação da função create acima, o que está faltando
    // antes do CustomerModel.selectAll()?
    // Dica: sem essa palavra o result.length abaixo não irá funcionar.
    const result =        CustomerModel.selectAll();

    // Dentro de um objeto, cada propriedade precisa ser separada
    // por um caractere. Qual caractere está faltando no final
    // da linha do total?
    // Dica: olhe como as propriedades method e headers são separadas
    // no arquivo fetchs.js.
    const customerData = {
      total: result.length
      customers: result
    };

    // Aqui queremos saber se a lista de clientes está vazia.
    // Qual número precisa ser colocado depois do ===?
    // Dica: quantos itens tem uma lista vazia?
    if (result.length ===  ) {
      return false;
    }

    return customerData;
  }
}

// Aqui estamos exportando uma instância (objeto) da classe.
// O que está faltando logo depois do nome CustomerService?
// Dica: compare com a última linha do arquivo customer.model.js.
export default new CustomerService;

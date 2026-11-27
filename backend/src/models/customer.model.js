/**
 * Neste import está faltando algo no final do db para 
 * que ele possa ser importado corretamente. 
 */
import conn from "../config/db";

class CustomerModel {
  async create(customer) {
    // nesta parte do codigo está faltando algo depois do sinal de igual
    const { customer_name, customer_email, customer_phone } =        ;
    // Aqui nesta linha antes do conn precisa colocar algo que a 
    // comunicação com o banco de dados funcione
    // Dentro dos parenteses são dois paramentos enviados para o banco da dados
    // o que está faltando entre os paramentros?
    const [result] =  conn.execute(
      `INSERT INTO customers 
        (customer_name, customer_email, customer_phone)
      VALUES
        (?, ?, ?);
      `
      [customer_name, customer_email, customer_phone],
    );


    return result;
  }

  async selectAll() {
    const query = `SELECT * FROM customers;`;
    // nesta linha aqui antes do conn está faltando algo?
    const [result] =       conn.execute(query);

    return result;
  }
}
export default new CustomerModel();

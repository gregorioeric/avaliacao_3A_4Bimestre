import CustomerService from "../services/customer.service.js";

class CustomerController {
  // Esta função usa o await lá dentro (linha do CustomerService.create),
  // mas para poder usar o await a função precisa de uma palavra-chave
  // antes do nome dela. Qual palavra está faltando antes do create?
  // Dica: olhe como as funções do arquivo customer.model.js começam.

  // Abaixo são dois parametros dentro dos parenteses 
  // um deles é o response e o outro é request,
  // Qual está faltando antes da virgula?
  create(, res) {
    // Na const abaixo depois do ponto está faltando 
    // a palavra que representa o corpo da requisição,
    // onde chegam os dados enviados pelo formulário
    // (nome, email e telefone). Qual é essa palavra?
    // Dica: é uma palavra em inglês que significa "corpo",
    // e no fetchs.js ela aparece dentro do fetch de POST
    // (body: JSON.stringify(data)).
    const customer = req.  ;
    const result = await CustomerService.create(customer);

    if (!result) {
      return res.status(400).json({ message: "Error creating customer" });
    }
    return res.status(201).json({
      // Dentro do objeto JSON todo valor precisa de uma chave (nome)
      // antes dos dois pontos. Qual é o nome da chave que está faltando?
      // Dica: é uma palavra em inglês que significa "sucesso".
      : "Customer Created Successfully!",
    });
  }

  // Assim como na função create, aqui também são dois parâmetros,
  // o primeiro já está ai (req), qual é o segundo que está faltando?
  // Dica: ele é usado nas linhas de return logo abaixo (res.status...).
  async findAllCustomers(req, ) {
    // O CustomerService.findAll() é uma função assíncrona, ou seja,
    // ela demora um pouco para responder. Qual palavra precisa ser
    // colocada antes do CustomerService para esperar o resultado?
    // Dica: é a mesma palavra usada na função create acima.
    const result =    CustomerService.findAll();

    if (!result) {
      return res.status(404).json({ message: "Customers not found" });
    }
    return res.status(200).json(result);
  }
}

export default new CustomerController();


import React from 'react'
import AddCard from './AddCard'

describe('<AddCard />', () => {

  const dataCard = {
    number: '4242 4242 4242 4242',
    holderName: 'Rafa teste teste',
    expirationDate: '12/28',
    cvv: '111',
    bank: 'Nubank'
  };

  beforeEach(() => {
    cy.viewport(1440, 900)
    // see: https://on.cypress.io/mounting-react
    cy.mount(<AddCard />)
  });

  it('validar alertas de erro', () => {
    cy.clickButton('Adicionar Cartão')

    const alertText = [
      'Número do cartão é obrigatório',
      'Nome do titular é obrigatório',
      'Data de expiração é obrigatória',
      'CVV é obrigatório',
      'Selecione um banco'
    ];

    alertText.forEach((text) => {
      cy.alertErrorText(text);
    })

  });

  it('preencher campos e submeter formulario', () => {

    cy.typeAllInputs(dataCard);

    cy.intercept('POST', 'http://wallet.cardfify.dev/api/cards', (req) => {

      req.reply({
        statusCode: 201,
        body: dataCard
      })
    }).as('addCard');

    cy.submitButton();

    cy.wait('@addCard')
    cy.wait(1000)

    cy.msg_successSubmit('Cartão cadastrado com sucesso!');
  });

  it('Validar alerta de cartão invalido', () => {

    cy.typeAllInputs({ ...dataCard, number: '1234 1234' });
    cy.submitButton();
    cy.alertErrorText('Número de cartão inválido');

  });

  it('Validar alerta de nome do cartão abaixo de 2 caracteres', () => {
    cy.typeAllInputs({ ...dataCard, holderName: 'R' });
    cy.submitButton();
    cy.alertErrorText('Nome deve ter pelo menos 2 caracteres')

  });

  it('Validar alerta de data do cartão invalida', () => {
    cy.typeAllInputs({ ...dataCard, expirationDate: '13/28' });
    cy.submitButton();
    cy.alertErrorText('Data de expiração inválida')
  });

  it('Validar alerta de CVV abaixo de 3 caracteres', () => {
    cy.typeAllInputs({ ...dataCard, cvv: '1' });
    cy.submitButton();
    cy.alertErrorText('CVV deve ter 3 ou 4 dígitos')

  });

  it('validar alerta de obrigatoriedade na escolha do banco', () => {
    cy.typeAllInputs({...dataCard, bank: null});
    cy.submitButton();
    cy.alertErrorText('Selecione um banco')

  })


});
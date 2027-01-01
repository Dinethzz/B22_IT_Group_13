const { When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const { adminToken, clientToken, api } = require('../api');

const today = () => new Date().toISOString().slice(0, 10); // UTC day

function send(role, method, url, body) {
  (role === 'Admin' ? adminToken() : clientToken()).then((t) => api(t, method, url, body).as('res'));
}
const res = () => cy.get('@res');

When('the {string} sends GET {string}', (role, url) => send(role, 'GET', url));
When('the {string} sends DELETE {string}', (role, url) => send(role, 'DELETE', url));
When('the {string} sends POST {string} with body {string}', (role, url, body) => send(role, 'POST', url, JSON.parse(body)));
When('the {string} asks for the sales sold today', (role) =>
  send(role, 'GET', `/api/admin/sales?soldFrom=${today()}&soldTo=${today()}`));

Then('the status code is {int}', (code) => res().its('status').should('eq', code));
Then('the message is {string}', (msg) => res().its('body.message').should('eq', msg));
Then('the {string} error is {string}', (field, msg) => res().its(`body.errors.${field}`).should('eq', msg));

Then('the sale has customer {string}, unit price {float} and total price {float}', (customer, unit, total) =>
  res().its('body.data').should((d) => {
    expect(d.customer).to.eq(customer);
    expect(d.unitPrice).to.eq(unit);
    expect(d.totalPrice).to.eq(total);
  }));

Then('plant {int} has stock {int}', (id, qty) =>
  adminToken().then((t) => api(t, 'GET', `/api/admin/plants/${id}`).its('body.data.quantity').should('eq', qty)));

Then('{int} sales are returned, newest first, with page size {int}', (n, size) =>
  res().its('body.data').should((d) => {
    expect(d.content).to.have.length(n);
    expect(d.size).to.eq(size);
    const times = d.content.map((s) => Date.parse(s.soldDate));
    expect(times).to.deep.eq([...times].sort((a, b) => b - a));
  }));

Then('the customers returned are {string}', (list) =>
  res().its('body.data.content').should((c) =>
    expect([...new Set(c.map((s) => s.customer))].sort()).to.deep.eq(list.split(',').sort())));

Then('{int} sales are returned with UTC sold dates', (n) =>
  res().its('body.data.content').should((c) => {
    expect(c).to.have.length(n);
    c.forEach((s) => expect(s.soldDate).to.match(/Z$/));
  }));

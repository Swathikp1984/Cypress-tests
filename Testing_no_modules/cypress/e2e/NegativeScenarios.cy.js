const data = require('../e2e/data');
let email;
let UserId;
describe('Testing API Endpoints Using Cypress', () => {

    it('Create user - all required feilds being requested with null', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"", "gender":"", "email":"", "status":""},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(422) 
                expect(response.body.data).to.deep.equal([ { "field": "email","message": "can't be blank" } ,{ "field": "name","message": "can't be blank"  },{ "field": "gender","message": "can't be blank, can be male of female"  },{ "field": "status","message": "can't be blank"  } ])
                
            })
    })

    it('Create user email address value as blank', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":"", "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(422) 
                expect(response.body.data).to.deep.equal([ { "field": "email","message": "can't be blank"  } ])
                                 
               
            })
    })
   
    it('Create a new user', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":"duplicat5euser908@test.com", "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                email = response.body.data.email   
                 UserId =    response.body.data.id                 
               
            })
    })

    it('Create user with existing email address', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":email, "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(422) 
                expect(response.body.data).to.deep.equal([ { "field": "email","message": "has already been taken"  } ])
                                 
               
            })
    })

    it('Update user - all required feilds being requested with null', () => {
        cy.request({
            method: "PUT",
            url: "users/"+UserId, 
            body: {"name":"", "gender":"", "email":"", "status":""},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(422) 
                expect(response.body.data).to.deep.equal([ { "field": "email","message": "can't be blank" } ,{ "field": "name","message": "can't be blank"  },{ "field": "gender","message": "can't be blank, can be male of female"  },{ "field": "status","message": "can't be blank"  } ])
                                
               
            })
    })

    it('Update user with no userId in the Url path', () => {
        cy.request({
            method: "PUT",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":"test@test.com", "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(404) 
            })
    })
    it('Update user with existing email address', () => {
        cy.request({
            method: "PUT",
            url: "users/"+UserId, 
            body: {"name":"Test11", "gender":"male", "email":"test@test.com", "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(422)                 
                expect(response.body.data).to.deep.equal([ { "field": "email","message": "has already been taken"  } ])
                
                
            })
    })

    it('Update user with invalid userid in the url path', () => {
        cy.request({
            method: "PUT",
            url: "users/sssss", 
            body: {"name":"Test11", "gender":"male", "email":"test@test.com", "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                expect(response).property('status').to.equal(404) 
                expect(response.body.data).to.have.property('message', 'Resource not found')
                
            })
    })

    it('Delete user request with no UserId in the path ', () => {   
        cy.request({
            method: "DELETE",
             url: "users/",
             headers: {
                Authorization: data.token,
                "Content-type": "application/json" },
                failOnStatusCode: false
            }).then((response) => { 
                    expect(response).property('status').to.equal(404)
                    
})
})

it('Delete user request with invalid UserId in the path ', () => {   
    cy.request({
        method: "DELETE",
         url: "users/gggddd",
         headers: {
            Authorization: data.token,
            "Content-type": "application/json" },
            failOnStatusCode: false
        }).then((response) => { 
            expect(response).property('status').to.equal(404) 
            expect(response.body.data).to.have.property('message', 'Resource not found')
                
})
})

    it('Delete above user ', () => {   
        cy.request({
            method: "DELETE",
             url: "users/"+UserId,
             headers: {
                Authorization: data.token,
                "Content-type": "application/json" }}).then((response) => { 
                    expect(response).property('status').to.equal(204)
                    
})
})
})


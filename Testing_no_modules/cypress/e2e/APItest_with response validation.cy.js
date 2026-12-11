const data = require('../e2e/data');
let UserId;

describe('Testing API Endpoints Using Cypress', () => {
   
    it('Create a user and store id', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":data.email, "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" }
            })
            .then((response) => { 
                         UserId = response.body.data.id   
            })
        })

            it('Edit above user details', () => {          
                   cy.request({
                        method: "PUT",
                        url: "users/"+UserId, 
                        body: {"name":"EditTest", "gender":"female", "email":data.email, "status":"Inactive"},
                        headers: {
                            Authorization: data.token,
                            "Content-type": "application/json" }
                        })
                        .then((response) => { 
                            expect(response).property('status').to.equal(200)
                            expect(response.body.data).to.have.property('name', 'EditTest') 
                            expect(response.body.data).to.have.property('gender', 'female') 
                            expect(response.body.data).to.have.property('email', data.email) 
                            expect(response.body.data).to.have.property('status', 'inactive')
                            expect(response.body.data).to.have.property('id', UserId)
                            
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

            it('Verify above user is no longer in the system ', () => {   
                cy.request({
                    method: "GET",
                     url: "users/"+UserId,
                     failOnStatusCode: false}).then((response) => {
                        expect(response).property('status').to.equal(404)
                      
    })
        })
    })

   
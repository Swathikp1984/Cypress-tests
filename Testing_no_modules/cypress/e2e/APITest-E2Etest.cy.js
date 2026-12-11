const data = require('../e2e/data');

describe('Testing API Endpoints Using Cypress', () => {
   
    it('Create , update and delete user', () => {
        cy.request({
            method: "POST",
            url: "users/", 
            body: {"name":"Test11", "gender":"male", "email":data.email, "status":"active"},
            headers: {
                Authorization: data.token,
                "Content-type": "application/json" }
            })
            .then((response) => { 
                        const UserId = response.body.data.id                         
                        return UserId
                    })
                    .then((UserId) => { cy.request({
                        method: "PUT",
                        url: "users/"+UserId, 
                        body: {"name":"Test112", "gender":"male", "email":data.email, "status":"active"},
                        headers: {
                            Authorization: data.token,
                            "Content-type": "application/json" }
                        })
                        .then((response) => { 
                                    const name = response.body.data.name                         
                                    return name
                                })
                                .then((name) => {                 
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

    })
})


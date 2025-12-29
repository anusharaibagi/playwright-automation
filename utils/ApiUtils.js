class ApiUtils
{
    constructor(apiContext,loginPayload)
    {
        this.apiContext = apiContext,
        this.loginPayload = loginPayload  
    }

    async getToken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            }
        )

        const loginResponseJson = await loginResponse.json();
        const token = await loginResponseJson.token;
        console.log(token);
        return token;
    }

    async createOrder(orderPayload)
    {
        const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: orderPayload,
                headers: {
                    'authorization': await this.getToken(),
                    'content-type': 'application/json'
                },
            })
        
            const orderResponseJson = await orderResponse.json();
            const orderedId = await orderResponseJson.orders[0]
        
            console.log("Order Id is : ", orderedId)
            return orderedId
    }
}

module.exports = {ApiUtils};
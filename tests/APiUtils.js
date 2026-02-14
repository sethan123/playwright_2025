class APiUtils {
    constructor(apiContext, loginPayLoad) {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }
 
    async getToken() {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
            data: this.loginPayLoad
        }); // 200, 201
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }
        // Add this method to APiUtils.js
    async getProducts(token) {
        const productsResponse = await this.apiContext.get(
            "https://rahulshettyacademy.com/api/ecom/product",
            {
                headers: {
                    'Authorization': token
                }
            }
        );
        if (!productsResponse.ok()) {
            throw new Error(`Products API failed with status ${productsResponse.status()}: ${await productsResponse.text()}`);
        }
        const productsJson = await productsResponse.json();
        return productsJson.data; // or adjust based on actual response structure
    }
    async createOrder(orderPayLoad) {
        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        });
        if (!orderResponse.ok()) {
            throw new Error(`Order API failed with status ${orderResponse.status()}: ${await orderResponse.text()}`);
        }
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        
        // Check if response contains orders array
        if (orderResponseJson.orders && orderResponseJson.orders.length > 0) {
            const orderId = orderResponseJson.orders[0];
            response.orderId = orderId;
        } else {
            // Log the error details
            console.error("Order creation failed:", orderResponseJson);
            throw new Error(`Order creation failed: ${orderResponseJson.message?.message || JSON.stringify(orderResponseJson)}`);
        }
 
        return response;
    }
}
 
module.exports = { APiUtils };
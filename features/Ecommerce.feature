Feature: Ecommerce validation
    @Regression
    Scenario Outline:Placing the order
    Given user login with "<useremails>" and "<passwords>"
    When user add "ZARA COAT 3" to the cart
    Then verify "ZARA COAT 3" is displayed in the cart
    When user enter valid details and place the order
    Then verify order is present in the order history

    Examples:
        | useremails               | passwords   | 
        | anusharaibagi@gmail.com  | Anusha@123  | 


# In playwright we can run the scenarios parallelly thorugh command line arguments:
# Give the number of scenarios you want to execute parallelly
# npx cucumber-js features/Ecommerce.feature --parallel 2 (2 scenarios runs parallelly)
# But we can't run feature files parallelly 
# If you want to run every time you can store the command in package.json file and run -> npm run cucumberRegression
// Runnable example: Signup Fraud Check (POST /v1.0/signup/fraud)
// Run it from the Getting Started module: save it as main.go, then `go run .`
// Parameters for signupFraudCheck (POST /v1.0/signup/fraud):
//   - body: SignupFraudRequest (required): request body object

package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	whoisfreaks "github.com/WhoisFreaks/whoisfreaks-go"
)

func main() {
	// Set the API key once on the context; every call made with ctx sends it.
	ctx := context.WithValue(context.Background(), whoisfreaks.ContextAPIKeys,
		map[string]whoisfreaks.APIKey{"ApiKeyAuth": {Key: os.Getenv("WHOISFREAKS_API_KEY")}})
	client := whoisfreaks.NewAPIClient(whoisfreaks.NewConfiguration())

	body := whoisfreaks.NewSignupFraudRequest("john.doe+trial3@quickmail-hub.xyz")
	body.SetIp("185.220.101.4")
	body.SetCountry("DE")
	body.SetDeepSearch(false)
	result, _, err := client.SignupFraudDetectionAPI.SignupFraudCheck(ctx).
		SignupFraudRequest(*body).Execute()
	if err != nil {
		log.Fatal(err)
	}
	out, _ := json.MarshalIndent(result, "", "  ")
	fmt.Println(string(out))
}

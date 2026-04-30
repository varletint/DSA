for ($i = 1; $i -le 1000000; $i++) {
    $email = "you$i@example.com"

    $body = @{
        "email" = $email
        "firstName" = "abubakar"
        "lastName" = "isah"
        "password" = "12345678"
        "phoneNumber" = "you@example.com"
    } | ConvertTo-Json

    Write-Host "Creating account for: $email..."

    Invoke-RestMethod -Uri "https://api.ingawafellowship.org/api/auth/register" `
        -Method Post `
        -Headers @{ "Content-Type" = "application/json" } `
        -Body $body
    
    Start-Sleep -Seconds 1 # Optional: Adds a 1-second delay between requests to prevent server errors
}

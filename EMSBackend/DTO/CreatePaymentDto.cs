public class CreatePaymentDto
{
    public int EncroachmentId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentMode { get; set; } = string.Empty;
    public string TransactionNo { get; set; } = string.Empty;
    
}
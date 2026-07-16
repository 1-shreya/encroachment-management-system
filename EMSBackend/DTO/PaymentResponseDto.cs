namespace EMSBackend.DTOs
{
    public class PaymentResponseDto
    {
        public int Id { get; set; }
        public int EncroachmentId { get; set; }
        public decimal Amount { get; set; }
        public string PaymentMode { get; set; } = string.Empty;
        public string TransactionNumber { get; set; } = string.Empty;
        public DateTime PaymentDate { get; set; }
    }
}
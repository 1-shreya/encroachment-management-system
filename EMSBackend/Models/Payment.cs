using System.ComponentModel.DataAnnotations;

namespace EMSBackend.Models
{
    public class Payment
    {
    public int Id { get; set; }
    public int EncroachmentId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentMode { get; set; }
    public string TransactionNo { get; set; }
    public DateTime PaymentDate { get; set; }
    
    }
}
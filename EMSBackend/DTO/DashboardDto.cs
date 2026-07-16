namespace EMSBackend.DTOs
{
    public class DashboardDto
    {
        public int TotalEncroachments { get; set; }
        public int PendingCases { get; set; }
        public int ResolvedCases { get; set; }
        public decimal TotalFineCollected { get; set; }
        public int TotalReleasedItems { get; set; }
    }
}
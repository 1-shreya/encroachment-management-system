namespace EMSBackend.DTO
{
    public class DashboardReportDto
    {
        public int TotalEncroachments { get; set; }

        public int ApprovedCases { get; set; }

        public int RejectedCases { get; set; }

        public int PendingCases { get; set; }

        public decimal TotalFineCollected { get; set; }
    }
}
namespace Application.DTOs
{
    public class QuickBooksPackageDto
    {
        public DateTime ExportDate { get; set; }
        public decimal TotalSales { get; set; }
        public decimal TotalFees { get; set; }
        public decimal NetRevenue { get; set; }
    }
}

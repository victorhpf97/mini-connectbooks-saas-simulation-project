namespace Domain.Entities
{
    public class MarketplaceImport
    {
        public int Id { get; set; }
        public string MarketplaceName { get; set; } = string.Empty; // Amazon, eBay etc.
        public double TotalSales { get; set; }                      // Valor bruto das vendas
        public double TotalFees { get; set; }                       // Taxas
        public double NetRevenue { get; set; }                      // Receita líquida
        public DateTime ImportDate { get; set; }                    // Quando foi recebido do MiniConnectBooks
    }
}

using System.Data;

namespace Infrastructure.Db
{
    public static class DatabaseInitializer
    {
        public static void Initialize(IDbConnection connection)
        {
            var createTable = @"
                CREATE TABLE IF NOT EXISTS MarketplaceImport (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    MarketplaceName TEXT NOT NULL,
                    TotalSales REAL NOT NULL,
                    TotalFees REAL NOT NULL,
                    NetRevenue REAL NOT NULL,
                    ImportDate TEXT NOT NULL
                );
            ";

            using var cmd = connection.CreateCommand();
            cmd.CommandText = createTable;
            cmd.ExecuteNonQuery();
        }
    }
}

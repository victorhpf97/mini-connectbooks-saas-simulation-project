using System.Data;
using Dapper;

namespace Infrastructure.Db;

public sealed class DatabaseInitializer
{
    private readonly DbConnectionFactory _factory;
    public DatabaseInitializer(DbConnectionFactory factory) => _factory = factory;

    public void EnsureCreated()
    {
        using var conn = _factory.CreateConnection();
        conn.Execute(@"
        CREATE TABLE IF NOT EXISTS MarketplaceData (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            MarketplaceName TEXT NOT NULL,
            TotalSales REAL NOT NULL,
            TotalFees REAL NOT NULL,
            NetRevenue REAL NOT NULL,
            SyncDate TEXT NOT NULL
        );"

);
    }
}
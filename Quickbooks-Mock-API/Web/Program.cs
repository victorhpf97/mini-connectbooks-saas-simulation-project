using Infrastructure.Db;
using Infrastructure.Repositories;
using Domain.Interfaces;
using Application.Services;

var builder = WebApplication.CreateBuilder(args);

// CORS Configuration
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Connection string SQLite
var connectionString = "Data Source=quickbooks-mock.db";

// Factory de conexão
builder.Services.AddSingleton(new DbConnectionFactory(connectionString));

// Repo + DB init
builder.Services.AddScoped<IMarketplaceImportRepository>(sp =>
{
    var factory = sp.GetRequiredService<DbConnectionFactory>();
    var connection = factory.CreateConnection();
    DatabaseInitializer.Initialize(connection);
    return new MarketplaceImportRepository(connection);
});

// Service
builder.Services.AddScoped<MarketplaceImportService>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS
app.UseCors();

app.UseHttpsRedirection();

// 👇 sem isso o Swagger fica vazio
app.MapControllers();

app.Run();

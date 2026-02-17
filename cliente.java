package com.energias;

import java.sql.*;

public class Cliente {
    private int id;
    private String nombre;
    private String email;
    private String telefono;
    private String direccion;
    private String tipoPropiedad;
    
    // Constructor, getters y setters
    public Cliente(String nombre, String email, String telefono, String direccion, String tipoPropiedad) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.direccion = direccion;
        this.tipoPropiedad = tipoPropiedad;
    }
    
    // Getters y Setters
    public int getId() { return id; }
    public String getNombre() { return nombre; }
    public String getEmail() { return email; }
    public String getTelefono() { return telefono; }
    public String getDireccion() { return direccion; }
    public String getTipoPropiedad() { return tipoPropiedad; }
    
    // Método para guardar cliente
    public boolean guardar() {
        String sql = "INSERT INTO clientes (nombre, email, telefono, direccion, tipo_propiedad) VALUES (?, ?, ?, ?, ?)";
        
        try (Connection conn = Database.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            
            stmt.setString(1, this.nombre);
            stmt.setString(2, this.email);
            stmt.setString(3, this.telefono);
            stmt.setString(4, this.direccion);
            stmt.setString(5, this.tipoPropiedad);
            
            int affectedRows = stmt.executeUpdate();
            
            if (affectedRows > 0) {
                try (ResultSet rs = stmt.getGeneratedKeys()) {
                    if (rs.next()) {
                        this.id = rs.getInt(1);
                        return true;
                    }
                }
            }
            return false;
        } catch (SQLException e) {
            System.err.println("Error al guardar cliente: " + e.getMessage());
            return false;
        }
    }
}
package com.energias.servlets;

import com.energias.Cliente;
import com.energias.Database;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;
import java.io.IOException;
import java.sql.*;

@WebServlet("/procesar-compra")
public class ProcesarCompraServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Obtener datos del formulario
        String nombre = request.getParameter("nombre");
        String email = request.getParameter("email");
        String telefono = request.getParameter("telefono");
        String direccion = request.getParameter("direccion");
        String tipoPropiedad = request.getParameter("tipo-instalacion");
        String metodoPago = request.getParameter("metodo-pago");
        
        // Crear y guardar cliente
        Cliente cliente = new Cliente(nombre, email, telefono, direccion, tipoPropiedad);
        boolean clienteGuardado = cliente.guardar();
        
        if (clienteGuardado) {
            // Guardar la compra en la base de datos
            try (Connection conn = Database.getConnection()) {
                // Obtener productos del carrito (simplificado)
                String[] productosIds = request.getParameterValues("productos");
                
                // Registrar la compra
                String sqlCompra = "INSERT INTO compras (cliente_id, metodo_pago, total, fecha) VALUES (?, ?, ?, NOW())";
                try (PreparedStatement stmtCompra = conn.prepareStatement(sqlCompra, Statement.RETURN_GENERATED_KEYS)) {
                    stmtCompra.setInt(1, cliente.getId());
                    stmtCompra.setString(2, metodoPago);
                    stmtCompra.setDouble(3, calcularTotal(productosIds)); // Método para calcular total
                    
                    if (stmtCompra.executeUpdate() > 0) {
                        try (ResultSet rs = stmtCompra.getGeneratedKeys()) {
                            if (rs.next()) {
                                int compraId = rs.getInt(1);
                                
                                // Registrar detalles de la compra
                                String sqlDetalle = "INSERT INTO detalles_compra (compra_id, producto_id, cantidad, precio) VALUES (?, ?, 1, ?)";
                                try (PreparedStatement stmtDetalle = conn.prepareStatement(sqlDetalle)) {
                                    for (String productoId : productosIds) {
                                        double precio = obtenerPrecioProducto(Integer.parseInt(productoId));
                                        
                                        stmtDetalle.setInt(1, compraId);
                                        stmtDetalle.setInt(2, Integer.parseInt(productoId));
                                        stmtDetalle.setDouble(3, precio);
                                        stmtDetalle.addBatch();
                                    }
                                    stmtDetalle.executeBatch();
                                }
                            }
                        }
                    }
                }
                
                // Redirigir a página de confirmación
                response.sendRedirect("confirmacion.html");
                
            } catch (SQLException e) {
                e.printStackTrace();
                response.sendRedirect("error.html");
            }
        } else {
            response.sendRedirect("error.html");
        }
    }
    
    private double calcularTotal(String[] productosIds) {
        // En una implementación real, calcularías el total basado en los productos
        return 0.0; // Simplificado para el ejemplo
    }
    
    private double obtenerPrecioProducto(int productoId) {
        // En una implementación real, obtendrías el precio de la base de datos
        return 0.0; // Simplificado para el ejemplo
    }
}
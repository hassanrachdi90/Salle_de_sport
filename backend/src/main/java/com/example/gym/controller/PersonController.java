package com.example.gym.controller;

import com.example.gym.model.Person;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.web.bind.annotation.*;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/persons")
@CrossOrigin(origins = "*")
public class PersonController {

    private final JdbcTemplate jdbc;

    @Autowired
    public PersonController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // RowMapper pour convertir ResultSet en Person
    private RowMapper<Person> personRowMapper = new RowMapper<>() {
        @Override
        public Person mapRow(ResultSet rs, int rowNum) throws SQLException {
            Person p = new Person();
            p.setId(rs.getLong("id"));
            p.setNom(rs.getString("nom"));
            p.setPrenom(rs.getString("prenom"));
            p.setEmail(rs.getString("email"));
            p.setTelephone(rs.getString("telephone"));
            p.setTypeAbonnement(rs.getString("type_abonnement"));
            p.setDateDebut(rs.getObject("date_debut", LocalDate.class));
            p.setDateFin(rs.getObject("date_fin", LocalDate.class));
            return p;
        }
    };

    // Lister tous les membres
    @GetMapping
    public List<Person> list() {
        String sql = "SELECT * FROM PERSONS";
        return jdbc.query(sql, personRowMapper);
    }

    // Créer un membre avec KeyHolder (pas de séquence)
    @PostMapping
    public Person create(@RequestBody Person p) {
        if (p.getDateDebut() != null && p.getDateFin() == null) {
            p.setDateFin(p.getDateDebut().plusMonths(1));
        }

        String sql = "INSERT INTO PERSONS (nom, prenom, email, telephone, type_abonnement, date_debut, date_fin) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?)";

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbc.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, new String[]{"id"}); // "id" is the generated column
            ps.setString(1, p.getNom());
            ps.setString(2, p.getPrenom());
            ps.setString(3, p.getEmail());
            ps.setString(4, p.getTelephone());
            ps.setString(5, p.getTypeAbonnement());
            ps.setObject(6, p.getDateDebut());
            ps.setObject(7, p.getDateFin());
            return ps;
        }, keyHolder);

        p.setId(keyHolder.getKey().longValue());
        return p;
    }

    // Récupérer par id
    @GetMapping("/{id}")
    public Person get(@PathVariable Long id) {
        String sql = "SELECT * FROM PERSONS WHERE id = ?";
        return jdbc.queryForObject(sql, personRowMapper, id);
    }

    // Mettre à jour
    @PutMapping("/{id}")
    public Person update(@PathVariable Long id, @RequestBody Person input) {
        String sql = "UPDATE PERSONS SET nom=?, prenom=?, email=?, telephone=?, type_abonnement=?, date_debut=?, date_fin=? WHERE id=?";
        jdbc.update(sql,
                input.getNom(),
                input.getPrenom(),
                input.getEmail(),
                input.getTelephone(),
                input.getTypeAbonnement(),
                input.getDateDebut(),
                input.getDateFin(),
                id
        );
        input.setId(id);
        return input;
    }

    // Supprimer
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        String sql = "DELETE FROM PERSONS WHERE id = ?";
        jdbc.update(sql, id);
    }
}
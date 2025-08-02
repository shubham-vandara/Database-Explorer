package com.database.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class DatabaseService {

	@Autowired
	private JdbcTemplate jdbcTemplate;

	public List<String> getDatabases() {
		List<String> allDatabase = jdbcTemplate.queryForList("SHOW DATABASES", String.class);

		// List of system DBs to ignore
		List<String> systemDatabases = List.of("information_schema", "mysql", "performance_schema", "sys");

		return allDatabase.stream().filter(db -> !systemDatabases.contains(db)).collect(Collectors.toList());
	}

	// List tables in a selected database
	@SuppressWarnings("deprecation")
	public List<String> getTables(String dbName) {
		String sql = "SELECT table_name FROM information_schema.tables WHERE table_schema = ?";
		return jdbcTemplate.queryForList(sql, new Object[] { dbName }, String.class);
	}

	// List columns in a table
	public List<Map<String, Object>> getColumns(String dbName, String tableName) {
		String sql = """
				    SELECT column_name, data_type
				    FROM information_schema.columns
				    WHERE table_schema = ? AND table_name = ?
				""";
		return jdbcTemplate.queryForList(sql, dbName, tableName);
	}

	// Sample data from the table
	public List<Map<String, Object>> getTableData(String dbName, String tableName) {
		String sql = String.format("SELECT * FROM %s.%s LIMIT 100", dbName, tableName);
		return jdbcTemplate.queryForList(sql);
	}
}

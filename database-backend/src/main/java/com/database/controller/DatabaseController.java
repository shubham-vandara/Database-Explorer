package com.database.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.database.service.DatabaseService;

@RestController
@RequestMapping("/api/explorer")
public class DatabaseController {

	@Autowired
	DatabaseService service;

	@GetMapping("/databases")
	public List<String> getDatabases() {		
		return service.getDatabases();
	}

	@GetMapping("/databases/{dbName}/tables")
	public List<String> getTables(@PathVariable String dbName) {
		return service.getTables(dbName);
	}

	@GetMapping("/databases/{dbName}/tables/{tableName}/columns")
	public List<Map<String, Object>> getColumns(@PathVariable String dbName, @PathVariable String tableName) {
		return service.getColumns(dbName, tableName);
	}

	@GetMapping("/databases/{dbName}/tables/{tableName}/data")
	public List<Map<String, Object>> getData(@PathVariable String dbName, @PathVariable String tableName) {
		return service.getTableData(dbName, tableName);
	}

}

package org.nd.template.utils;

import java.time.LocalDate;
import java.util.LinkedHashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import tools.jackson.databind.util.StdConverter;

public class JsonNodeToLocalDate extends StdConverter<LinkedHashMap<String, Object>, LocalDate> {
	private static Logger logger = LoggerFactory.getLogger(JsonNodeToLocalDate.class);

	/*
	 * { "calendar": { "identifier": "gregory" }, "era": "AD", "year": 2026, "month": 11, "day": 1 }
	 */
	@Override
	public LocalDate convert(LinkedHashMap<String, Object> value) {
		int year = (Integer) value.get("year");
		int month = (Integer) value.get("month");
		int day = (Integer) value.get("day");
		LocalDate date = LocalDate.of(year, month, day);
		return date;
	}
}
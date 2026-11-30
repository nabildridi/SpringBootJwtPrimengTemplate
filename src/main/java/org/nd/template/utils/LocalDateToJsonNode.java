package org.nd.template.utils;

import java.time.LocalDate;
import java.util.LinkedHashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import tools.jackson.databind.util.StdConverter;

public class LocalDateToJsonNode extends StdConverter<LocalDate, LinkedHashMap<String, Object>> {
	private static Logger logger = LoggerFactory.getLogger(LocalDateToJsonNode.class);

	/*
	 * { "calendar": { "identifier": "gregory" }, "era": "AD", "year": 2026, "month": 11, "day": 1 } {calendar={identifier=gregory}, era=AD, year=2026,
	 * month=11, day=1}
	 */
	@Override
	public LinkedHashMap<String, Object> convert(LocalDate value) {
		LinkedHashMap<String, Object> map = new LinkedHashMap<String, Object>();
		map.put("era", "AD");
		map.put("year", Integer.valueOf(value.getYear()));
		map.put("month", Integer.valueOf(value.getMonthValue()));
		map.put("day", Integer.valueOf(value.getDayOfMonth()));
		LinkedHashMap<String, Object> subMap = new LinkedHashMap<String, Object>();
		subMap.put("identifier", "gregory");
		map.put("calendar", subMap);
		return map;
	}
}